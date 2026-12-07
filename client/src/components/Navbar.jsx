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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-3 sm:px-6 lg:px-10 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-2xl liquid-glass transition-all duration-500 ${
            scrolled ? 'px-4 py-2.5 shadow-glass' : 'px-5 py-3.5'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Brand Logo + Location Selector */}
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange via-brand-coral to-red-600 flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight block leading-none">
                    CRAVE<span className="text-brand-orange">.</span>ATELIER
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 font-semibold block mt-0.5">
                    Haute Delivery
                  </span>
                </div>
              </Link>

              {/* Floating Location Pill */}
              <button
                onClick={() => setLocationModalOpen(true)}
                className="hidden xl:flex items-center gap-2.5 pl-3 pr-3.5 py-1.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/10 border border-charcoal-900/10 dark:border-white/10 transition-all group"
              >
                <div className="w-7 h-7 rounded-lg bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold leading-none">
                    Delivering to • {currentLocation.eta}
                  </p>
                  <p className="text-xs font-bold text-charcoal-950 dark:text-white truncate max-w-[165px] mt-0.5">
                    {currentLocation.label}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-brand-orange transition-colors" />
              </button>
            </div>

            {/* Center: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-charcoal-900/5 dark:bg-white/[0.04] p-1 rounded-xl border border-charcoal-900/5 dark:border-white/10">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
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
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  location.pathname.startsWith('/admin')
                    ? 'bg-amber-500 text-charcoal-950 font-bold'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            </nav>

            {/* Right: Smart Search, FoodCoins, Favorites, Cart, Theme, Profile */}
            <div className="flex items-center gap-2">
              {/* Instant Search Trigger */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/15 border border-charcoal-900/10 dark:border-white/10 transition-all text-xs text-zinc-600 dark:text-zinc-300"
                title="Search dishes, kitchens, cuisines (Ctrl+K)"
              >
                <Search className="w-4 h-4 text-brand-orange" />
                <span className="hidden md:inline font-medium">Crave search...</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-charcoal-900/10 dark:bg-white/10 text-zinc-500 dark:text-zinc-400 font-mono">
                  ⌘K
                </kbd>
              </button>

              {/* FoodCoins Clay Badge */}
              <Link
                to="/profile"
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 text-xs font-bold hover:scale-105 transition-transform"
                title="Your Loyalty FoodCoins"
              >
                <Coins className="w-3.5 h-3.5" />
                <span>{user?.foodCoins || 1480}</span>
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/15 border border-charcoal-900/10 dark:border-white/10 transition-all"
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
                className="relative p-2.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-rose-500/15 border border-charcoal-900/10 dark:border-white/10 transition-all group"
                title="Saved Favorites"
              >
                <Heart className="w-4 h-4 text-zinc-700 dark:text-zinc-200 group-hover:text-rose-500 transition-colors" />
                {totalFavorites > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {totalFavorites}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Button */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-brand-orange to-brand-coral text-white font-bold text-xs shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Bag</span>
                <span className="px-1.5 py-0.5 rounded-full bg-black/25 text-[11px] font-extrabold">
                  {totalCartItems}
                </span>
              </motion.button>

              {/* Profile / Auth Button */}
              {isAuthenticated && user ? (
                <button
                  onClick={() => navigate('/profile')}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-white/10 border border-charcoal-900/10 dark:border-white/10 transition-all"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg object-cover ring-1 ring-brand-orange/50"
                  />
                  <span className="hidden xl:inline text-xs font-bold max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                </button>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold"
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
