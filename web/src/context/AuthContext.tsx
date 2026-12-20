import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { parseSupabaseError } from '../lib/errors';
import { fetchUserProfile } from '../services/marketplaceApi';
import type { UserProfile } from '../types/marketplace';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  isAdmin: boolean;
  refreshProfile: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<{ needsConfirmation: boolean }>;
  signOut: () => Promise<void>;
  sendPasswordRecovery: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));

  const loadProfileForUser = useCallback(async (activeUser: User | null) => {
    if (!activeUser) {
      setProfile(null);
      return;
    }
    try {
      const loaded = await fetchUserProfile(
        activeUser.id,
        activeUser.email ?? '',
        activeUser.user_metadata as Record<string, unknown> | undefined
      );
      setProfile(loaded);
    } catch {
      setProfile({
        user_id: activeUser.id,
        email: activeUser.email ?? '',
        full_name: activeUser.email?.split('@')[0] ?? 'مستخدم',
        phone: null,
        preferred_language: 'ar',
        created_at: null,
        isAdmin: false,
        roles: [],
      });
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      loadProfileForUser(data.session?.user ?? null).finally(() => {
        if (mounted) setIsLoading(false);
      });
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      void loadProfileForUser(nextSession?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [loadProfileForUser]);

  const refreshProfile = useCallback(async () => {
    await loadProfileForUser(session?.user ?? null);
  }, [loadProfileForUser, session]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      throw new Error('قاعدة Supabase غير مرتبطة بعد.');
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      throw new Error(parseSupabaseError(error, 'تعذر تسجيل الدخول.'));
    }
  }, []);

  const signUp = useCallback(async (email: string, password: string, fullName: string, phone: string) => {
    if (!supabase) {
      throw new Error('قاعدة Supabase غير مرتبطة بعد.');
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          ...(phone.trim() ? { phone: phone.trim() } : {}),
          preferred_language: 'ar',
        },
      },
    });
    if (error) {
      throw new Error(parseSupabaseError(error, 'تعذر إنشاء الحساب.'));
    }
    // Check empty identities array for duplicate email under Supabase enumeration protection
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error('هذا البريد الإلكتروني مسجل مسبقاً. يرجى تسجيل الدخول أو استخدام استعادة كلمة المرور.');
    }
    return { needsConfirmation: !data.session };
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setProfile(null);
  }, []);

  const sendPasswordRecovery = useCallback(async (email: string) => {
    if (!supabase) {
      throw new Error('قاعدة Supabase غير مرتبطة بعد.');
    }
    const redirectTo = `${window.location.origin}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
    if (error) {
      throw new Error(parseSupabaseError(error, 'تعذر إرسال رابط استعادة كلمة المرور.'));
    }
  }, []);

  const updatePassword = useCallback(async (newPassword: string) => {
    if (!supabase) {
      throw new Error('قاعدة Supabase غير مرتبطة بعد.');
    }
    if (newPassword.length < 6) {
      throw new Error('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      throw new Error(parseSupabaseError(error, 'تعذر تحديث كلمة المرور.'));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        profile,
        isLoading,
        isAdmin: profile?.isAdmin === true,
        refreshProfile,
        signIn,
        signUp,
        signOut,
        sendPasswordRecovery,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
