import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Grid2x2,
  Headphones,
  Heart,
  HelpCircle,
  Home,
  LogOut,
  Menu,
  Plus,
  Search,
  Shield,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CategoryArtwork } from './CategoryArtwork';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { buildOrderedCategorySlots } from '../data/categoryIcons';
import type { MainCategory } from '../types/marketplace';

interface NavbarProps {
  categories: MainCategory[];
}

export const Navbar: React.FC<NavbarProps> = ({ categories }) => {
  const { user, profile, isAdmin, signOut } = useAuth();
  const { favoriteIds } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const catsRef = useRef<HTMLDivElement>(null);
  const accRef = useRef<HTMLDivElement>(null);

  const orderedSlots = buildOrderedCategorySlots(categories);

  useEffect(() => {
    setMobileOpen(false);
    setCatsOpen(false);
    setAccountOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (catsRef.current && !catsRef.current.contains(e.target as Node)) setCatsOpen(false);
      if (accRef.current && !accRef.current.contains(e.target as Node)) setAccountOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-l from-navy-900 via-[#082745] to-navy-900 text-white shadow-md">
      {/* Subtle gold hairline at bottom matching the reference sweep */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between gap-3">
          {/* Right (RTL start): Official Brand Logo */}
          <Link to="/" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-xl">
            <BrandLogo />
          </Link>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3" aria-label="التنقل الرئيسي">
            <Link
              to="/"
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[14.5px] font-display font-bold transition ${
                isHome
                  ? 'btn-gold shadow-gold'
                  : 'text-white/90 hover:text-gold-300 hover:bg-white/5'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>الرئيسية</span>
            </Link>

            {/* Mega dropdown for 18 main categories */}
            <div className="relative" ref={catsRef}>
              <button
                type="button"
                onClick={() => setCatsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium transition ${
                  location.pathname.startsWith('/categories') || catsOpen
                    ? 'text-gold-300 bg-white/10'
                    : 'text-white/90 hover:text-gold-300 hover:bg-white/5'
                }`}
              >
                <Grid2x2 className="h-4 w-4" />
                <span>الأقسام</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${catsOpen ? 'rotate-180' : ''}`} />
              </button>

              {catsOpen && (
                <div className="absolute right-0 mt-3 w-[680px] rounded-2xl bg-white p-5 text-navy-900 shadow-2xl border border-canvas-border z-50">
                  <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-canvas-border">
                    <span className="font-display font-bold text-[15px] flex items-center gap-2">
                      <span className="section-dash" />
                      الأقسام الرئيسية ({orderedSlots.length})
                    </span>
                    <Link
                      to="/categories"
                      className="text-xs font-semibold text-emeraldBrand-700 hover:text-gold-600"
                    >
                      تصفح جميع الأقسام الفرعية ←
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-2 max-h-[380px] overflow-y-auto pl-1">
                    {orderedSlots.map((slot) => {
                      const label = slot.dbCategory?.name_ar ?? slot.preset.labelAr;
                      const target = slot.dbCategory
                        ? `/search?category=${encodeURIComponent(slot.dbCategory.id)}`
                        : `/search?q=${encodeURIComponent(slot.preset.labelAr)}`;
                      return (
                        <Link
                          key={slot.dbCategory?.id ?? slot.preset.key}
                          to={target}
                          className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-canvas-tile transition"
                        >
                          <CategoryArtwork visualKey={slot.preset.key} className="h-8 w-8 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold text-navy-900 truncate">{label}</div>
                            {slot.dbCategory && (
                              <div className="text-[11px] text-slate-500">
                                {slot.dbCategory.subCategories.length} قسم فرعي
                              </div>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/search"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium transition ${
                location.pathname.startsWith('/search')
                  ? 'text-gold-300 bg-white/10'
                  : 'text-white/90 hover:text-gold-300 hover:bg-white/5'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>بحث متقدم</span>
            </Link>

            <Link
              to="/help"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium transition ${
                location.pathname === '/help'
                  ? 'text-gold-300 bg-white/10'
                  : 'text-white/90 hover:text-gold-300 hover:bg-white/5'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span>المساعدة</span>
            </Link>

            <Link
              to="/contact"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium transition ${
                location.pathname === '/contact'
                  ? 'text-gold-300 bg-white/10'
                  : 'text-white/90 hover:text-gold-300 hover:bg-white/5'
              }`}
            >
              <Headphones className="h-4 w-4" />
              <span>تواصل معنا</span>
            </Link>
          </nav>

          {/* Left (RTL end): Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              to="/favorites"
              aria-label="المفضلة"
              title="المفضلة"
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
                location.pathname === '/favorites'
                  ? 'border-gold-400 bg-white/15 text-gold-300'
                  : 'border-white/25 bg-white/5 text-white/90 hover:border-gold-400 hover:text-gold-300'
              }`}
            >
              <Heart className={`h-4 w-4 ${favoriteIds.length > 0 ? 'fill-red-400 text-red-400' : ''}`} />
              {favoriteIds.length > 0 && (
                <span className="absolute -top-1 -left-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-black text-navy-900">
                  {favoriteIds.length > 99 ? '99+' : favoriteIds.length}
                </span>
              )}
            </Link>

            <Link
              to="/ads/new"
              className="btn-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-display font-extrabold shadow-gold"
            >
              <Plus className="h-4 w-4 stroke-[2.6]" />
              <span>أضف إعلان</span>
            </Link>

            {user ? (
              <div className="relative" ref={accRef}>
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-4 py-2 text-[13.5px] font-medium text-white hover:border-gold-400 hover:bg-white/10 transition"
                >
                  {isAdmin ? (
                    <Shield className="h-4 w-4 text-gold-400" />
                  ) : (
                    <User className="h-4 w-4 text-gold-300" />
                  )}
                  <span className="max-w-[120px] truncate">
                    {profile?.full_name || user.email?.split('@')[0] || 'حسابي'}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                </button>

                {accountOpen && (
                  <div className="absolute left-0 mt-2.5 w-56 rounded-2xl bg-white py-2 text-navy-900 shadow-2xl border border-canvas-border z-50">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium hover:bg-canvas-tile"
                    >
                      <User className="h-4 w-4 text-emeraldBrand-700" />
                      <span>حسابي وإعلاناتي</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-gold-700 hover:bg-gold-100/50"
                      >
                        <Shield className="h-4 w-4 text-gold-600" />
                        <span>لوحة الإدارة</span>
                      </Link>
                    )}
                    <div className="my-1 border-t border-canvas-border" />
                    <button
                      type="button"
                      onClick={async () => {
                        await signOut();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-transparent px-4 py-2 text-[13.5px] font-medium text-white hover:border-gold-400 hover:text-gold-300 transition"
              >
                <User className="h-4 w-4" />
                <span>دخول / إنشاء حساب</span>
              </Link>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/ads/new"
              className="btn-gold sm:hidden inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-display font-bold"
            >
              <Plus className="h-4 w-4" />
              <span>أضف</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white hover:bg-white/10"
              aria-label="القائمة"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-navy-950 px-4 py-4 space-y-2">
          <Link to="/" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <Home className="h-4 w-4 text-gold-400" />
            <span>الرئيسية</span>
          </Link>
          <Link to="/categories" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <Grid2x2 className="h-4 w-4 text-gold-400" />
            <span>الأقسام</span>
          </Link>
          <Link to="/search" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <Search className="h-4 w-4 text-gold-400" />
            <span>بحث متقدم</span>
          </Link>
          <Link to="/favorites" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <Heart className="h-4 w-4 text-gold-400" />
            <span>المفضلة ({favoriteIds.length})</span>
          </Link>
          <Link to="/help" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <HelpCircle className="h-4 w-4 text-gold-400" />
            <span>المساعدة</span>
          </Link>
          <Link to="/contact" className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <Headphones className="h-4 w-4 text-gold-400" />
            <span>تواصل معنا</span>
          </Link>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white">
                  <User className="h-4 w-4 text-gold-300" />
                  <span>حسابي وإعلاناتي</span>
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="flex items-center gap-2.5 rounded-xl bg-gold-500/20 px-4 py-3 text-sm font-semibold text-gold-300">
                    <Shield className="h-4 w-4" />
                    <span>لوحة الإدارة</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    navigate('/');
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  <span>تسجيل الخروج</span>
                </button>
              </>
            ) : (
              <Link to="/auth" className="btn-gold text-center rounded-xl px-4 py-3 text-sm font-display font-bold">
                دخول / إنشاء حساب
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
