import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { useAppStore } from './store/useAppStore';
import Navbar from './components/Navbar';
import { SearchModal, LocationModal } from './components/SearchAndLocationModals';
import { FoodDetailModal, CartDrawer } from './components/FoodModalAndCartDrawer';
import { AuthModal, ToastContainer, Footer } from './components/AuthToastAndFooter';
import HomePage from './pages/HomePage';
import { MenuPage, RestaurantsPage, OffersPage, FavoritesPage } from './pages/CatalogAndOffersPages';
import { CheckoutPage, TrackOrderPage, ProfilePage } from './pages/CheckoutTrackAndProfilePages';
import { AdminDashboardPage, NotFoundPage } from './pages/AdminAndErrorPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  const { fetchInitialData, theme, setTheme } = useAppStore();

  useEffect(() => {
    setTheme(theme);
    fetchInitialData();

    // Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col justify-between bg-cream-50 text-charcoal-950 dark:bg-charcoal-950 dark:text-cream-50 transition-colors duration-500">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/restaurants" element={<RestaurantsPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin/*" element={<AdminDashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Global Floating Liquid-Glass Modals & Drawers */}
        <SearchModal />
        <LocationModal />
        <FoodDetailModal />
        <CartDrawer />
        <AuthModal />
        <ToastContainer />
      </div>
    </Router>
  );
}
