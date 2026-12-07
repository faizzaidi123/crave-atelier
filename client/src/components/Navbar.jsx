import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Heart,
  ShoppingBag,
  User,
  Sun,
  Moon,
  Sparkles,
  ChevronDown,
  Compass,
  UtensilsCrossed,
  Tag,
  Truck,
  Home,
  ShieldCheck,
  Coins,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const {
    theme,
    setTheme,
    cart,
    favoriteFoods,
    favoriteRestaurants,
    currentLocation,
    setLocationModalOpen,
    setSearchModalOpen,
    setCartOpen,
    setAuthModalOpen,
    user,
    isAuthenticated,
  } = useAppStore();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (y / totalHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((acc, i) => acc + i.quantity, 0);
  const totalFavorites = favoriteFoods.length + favoriteRestaurants.length;

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Restaurants', path: '/restaurants', icon: Compass },
    { name: 'Menu', path: '/menu', icon: UtensilsCrossed },
    { name: 'Offers', path: '/offers', icon: Tag },
    { name: 'Track Order', path: '/track-order', icon: Truck },
  ];

  // Keyboard shortcut Cmd/Ctrl + K for instant global search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchModalOpen]);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-brand-orange via-brand-coral to-amber-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Desktop & Tablet Floating Liquid-Glass Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-3 sm:px-5 lg:px-6 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div
          className={`mx-auto w-full max-w-[1400px] rounded-2xl liquid-glass transition-all duration-500 ${
            scrolled ? 'px-3 sm:px-4 py-2.5 shadow-glass' : 'px-3.5 sm:px-5 py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-2 lg:gap-3 min-w-0">
            {/* Left: Brand Logo + Location Selector */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link to="/" className="flex items-center gap-2.5 group shrink-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-orange via-brand-coral to-red-600 flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-base sm:text-lg tracking-tight block leading-none whitespace-nowrap">
                    CRAVE<span className="text-brand-orange">.</span>ATELIER
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 font-semibold block mt-0.5 whitespace-nowrap">
                    Haute Delivery
                  </span>
                </div>
              </Link>

              {/* Compact Location Button (< 2xl) */}
              <button
                onClick={() => setLocationModalOpen(true)}
                className="flex 2xl:hidden h-9 w-9 items-center justify-center rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/15 border border-charcoal-900/10 dark:border-white/10 transition-all text-brand-orange shrink-0"
                title={`Delivering to: ${currentLocation.label} (${currentLocation.eta})`}
                aria-label="Select delivery location"
              >
                <MapPin className="w-4 h-4" />
              </button>

              {/* Floating Location Pill (2xl+) */}
              <button
                onClick={() => setLocationModalOpen(true)}
                className="hidden 2xl:flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/10 border border-charcoal-900/10 dark:border-white/10 transition-all group shrink-0"
              >
                <div className="w-6 h-6 rounded-lg bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold leading-none whitespace-nowrap">
                    {currentLocation.eta}
                  </p>
                  <p className="text-xs font-bold text-charcoal-950 dark:text-white truncate max-w-[130px] mt-0.5">
                    {currentLocation.label}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-brand-orange transition-colors" />
              </button>
            </div>

            {/* Center: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-charcoal-900/5 dark:bg-white/[0.04] p-1 rounded-xl border border-charcoal-900/5 dark:border-white/10 shrink-0">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-charcoal-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active-pill"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-brand-orange to-brand-coral shadow-md shadow-brand-orange/25"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
              <Link
                to="/admin"
                className={`relative px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 transition-all ${
                  location.pathname.startsWith('/admin')
                    ? 'bg-amber-500 text-charcoal-950 font-bold'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            </nav>

            {/* Right: Smart Search, FoodCoins, Theme, Favorites, Cart, Profile */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Instant Search Trigger */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex h-9 items-center gap-2 px-2.5 xl:px-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/15 border border-charcoal-900/10 dark:border-white/10 transition-all text-xs text-zinc-600 dark:text-zinc-300 shrink-0"
                title="Search dishes, kitchens, cuisines (Ctrl+K)"
                aria-label="Open search"
              >
                <Search className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="hidden 2xl:inline font-medium whitespace-nowrap">Search...</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] rounded bg-charcoal-900/10 dark:bg-white/10 text-zinc-500 dark:text-zinc-400 font-mono">
                  ⌘K
                </kbd>
              </button>

              {/* FoodCoins Clay Badge */}
              <Link
                to="/profile"
                className="hidden xl:flex h-9 items-center gap-1.5 px-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 text-xs font-bold hover:scale-105 transition-transform shrink-0"
                title="Your Loyalty FoodCoins"
              >
                <Coins className="w-3.5 h-3.5 shrink-0" />
                <span>{user?.foodCoins || 1480}</span>
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/15 border border-charcoal-900/10 dark:border-white/10 transition-all shrink-0"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-charcoal-800" />
                )}
              </button>

              {/* Favorites */}
              <Link
                to="/favorites"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-rose-500/15 border border-charcoal-900/10 dark:border-white/10 transition-all group shrink-0"
                title="Saved Favorites"
                aria-label="Saved Favorites"
              >
                <Heart className="w-4 h-4 text-zinc-700 dark:text-zinc-200 group-hover:text-rose-500 transition-colors" />
                {totalFavorites > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-cream-50 dark:ring-charcoal-950">
                    {totalFavorites}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Button */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setCartOpen(true)}
                className="relative flex h-9 items-center gap-1.5 px-2.5 sm:px-3 rounded-xl bg-gradient-to-r from-brand-orange to-brand-coral text-white font-bold text-xs shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 transition-all shrink-0"
                aria-label="Open cart drawer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="hidden xl:inline whitespace-nowrap">Bag</span>
                <span className="px-1.5 py-0.5 rounded-full bg-black/25 text-[11px] font-extrabold leading-none">
                  {totalCartItems}
                </span>
              </motion.button>

              {/* Profile / Auth Button */}
              {isAuthenticated && user ? (
                <button
                  onClick={() => navigate('/profile')}
                  className="flex h-9 items-center gap-2 p-1 2xl:pl-1.5 2xl:pr-2.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-white/10 border border-charcoal-900/10 dark:border-white/10 transition-all shrink-0"
                  title={`${user.name} Profile`}
                  aria-label="Open profile"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg object-cover ring-1 ring-brand-orange/50"
                  />
                  <span className="hidden 2xl:inline text-xs font-bold max-w-[80px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="flex h-9 items-center gap-1.5 px-3 rounded-xl bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Animated Liquid-Glass Navigation */}
      <nav className="lg:hidden fixed bottom-3 left-3 right-3 z-50 rounded-2xl liquid-glass px-3 py-2 shadow-2xl">
        <div className="flex items-center justify-around">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                  isActive ? 'text-brand-orange font-bold' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px]">{item.name}</span>
              </Link>
            );
          })}
          <Link
            to="/admin"
            className={`flex flex-col items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
              location.pathname.startsWith('/admin') ? 'text-amber-400 font-bold' : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px]">Admin</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
