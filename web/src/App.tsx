import React from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { SearchPage } from './pages/SearchPage';
import { ListingDetailPage } from './pages/ListingDetailPage';
import { AdFormPage } from './pages/AdFormPage';
import { AuthPage } from './pages/AuthPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { HelpPage } from './pages/HelpPage';
import { ContactPage } from './pages/ContactPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { fetchAds, fetchCategories } from './services/marketplaceApi';
import { supabaseConfigStatus } from './lib/supabase';

export const App: React.FC = () => {
  const isReady = supabaseConfigStatus.kind === 'valid';

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    enabled: isReady,
    staleTime: 1000 * 60 * 10,
  });

  const {
    data: latestAds = [],
    isLoading: isLoadingAds,
    error: adsError,
  } = useQuery({
    queryKey: ['latest_ads', categories.length],
    queryFn: () => fetchAds({}, categories, { includeAllStatuses: false, limit: 12 }),
    enabled: isReady,
    staleTime: 1000 * 60 * 2,
  });

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-navy-900">
      <Navbar categories={categories} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                categories={categories}
                isLoadingCategories={isReady && isLoadingCategories}
                latestAds={latestAds}
                isLoadingAds={isReady && isLoadingAds}
                adsError={adsError instanceof Error ? adsError.message : null}
              />
            }
          />
          <Route
            path="/categories"
            element={<CategoriesPage categories={categories} isLoading={isReady && isLoadingCategories} />}
          />
          <Route path="/search" element={<SearchPage categories={categories} />} />
          <Route path="/favorites" element={<FavoritesPage categories={categories} />} />
          <Route path="/ads/new" element={<AdFormPage categories={categories} />} />
          <Route path="/ads/:id/edit" element={<AdFormPage categories={categories} />} />
          <Route path="/ads/:id" element={<ListingDetailPage categories={categories} />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/profile" element={<ProfilePage categories={categories} />} />
          <Route path="/admin" element={<AdminDashboardPage categories={categories} />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={
              <div className="max-w-[540px] mx-auto px-4 py-16 text-center">
                <h1 className="font-display font-black text-4xl text-navy-900">404</h1>
                <p className="mt-2 text-slate-600">الصفحة المطلوبة غير موجودة.</p>
                <Link to="/" className="btn-gold inline-block rounded-xl px-6 py-2.5 mt-5 font-display text-sm font-bold">
                  العودة للرئيسية
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
