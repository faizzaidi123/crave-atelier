import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Star,
  Clock,
  Truck,
  Flame,
  ArrowRight,
  Search,
  MapPin,
  ShieldCheck,
  Award,
  ChefHat,
  Zap,
  Heart,
  Smartphone,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { FoodCard, RestaurantCard } from '../components/FoodAndRestaurantCards';

export default function HomePage() {
  const {
    categories,
    foods,
    restaurants,
    reviews,
    activeCategory,
    setActiveCategory,
    currentLocation,
    setLocationModalOpen,
    setSearchModalOpen,
    setSelectedFoodModal,
    addToCart,
    addToast,
  } = useAppStore();

  const navigate = useNavigate();

  // Interactive Mouse Parallax for Spatial UI Hero
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePos({ x, y });
  };

  // Live Flash Deal Countdown Timer (02 : 14 : 37)
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 14, seconds: 37 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            hours = hours > 0 ? hours - 1 : 2;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  const filteredTrendingFoods =
    activeCategory === 'All'
      ? foods.slice(0, 8)
      : foods.filter((f) => f.category.toLowerCase() === activeCategory.toLowerCase());

  const chefRecommendedFoods = foods.filter((f) => f.isChefRecommendation);
  const flashDealFoods = foods.filter((f) => f.isFlashDeal);

  return (
    <div className="space-y-24 pb-20">
      {/* =====================================================================
          2. ADVANCED SPATIAL UI HERO SECTION
      ====================================================================== */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative pt-28 sm:pt-36 pb-12 lg:pb-20 overflow-hidden bg-grain"
      >
        {/* Ambient Mesh Gradients */}
        <div className="absolute top-12 left-10 w-[420px] h-[420px] bg-brand-orange/20 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[450px] h-[450px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* LEFT SIDE: Editorial Typography + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-6"
            >
              {/* Small Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass border border-brand-orange/30 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-orange">
                  FAST • FRESH • DELIVERED
                </span>
              </div>

              {/* Editorial Display Structure */}
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.28em] text-zinc-400">
                  CRAVE IT. FIND IT. GET IT.
                </p>
                <h1 className="font-display font-extrabold text-4xl sm:text-6xl xl:text-[66px] leading-[1.04] tracking-tight">
                  Food you love, <br />
                  delivered{' '}
                  <span className="bg-gradient-to-r from-brand-orange via-brand-coral to-amber-400 bg-clip-text text-transparent">
                    beautifully.
                  </span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-xl leading-relaxed">
                Discover exceptional dishes from the best restaurants around you—from 72-hour fermented Neapolitan
                sourdough to smoked Awadhi handis, delivered in temperature-locked pods.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/menu')}
                  className="px-7 py-4 rounded-2xl bg-gradient-to-r from-brand-orange via-brand-coral to-red-600 text-white font-display font-extrabold text-sm flex items-center gap-2.5 shadow-xl shadow-brand-orange/35"
                >
                  <span>Explore Food</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (foods[0]) setSelectedFoodModal(foods[0]);
                    else navigate('/menu');
                  }}
                  className="px-7 py-4 rounded-2xl liquid-glass font-display font-extrabold text-sm hover:border-brand-orange/50 transition-all flex items-center gap-2"
                >
                  <Flame className="w-4 h-4 text-brand-orange" />
                  <span>Order Now</span>
                </motion.button>
              </div>

              {/* Trust Statistics Row */}
              <div className="pt-6 grid grid-cols-3 gap-4 max-w-md border-t border-charcoal-900/10 dark:border-white/10">
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-brand-orange">22 min</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Avg. Thermal Dispatch</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl">4.9 ★</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">68k+ Verified Reviews</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400">100%</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Chef-Sealed Packaging</p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE: Spatial UI 3D Perspective Plate + Floating Ingredients + Glass Cards */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[440px] sm:min-h-[520px]">
              {/* Rotating glowing aura behind plate */}
              <div className="absolute w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-brand-orange/30 via-amber-500/15 to-rose-500/25 blur-2xl animate-pulse-glow" />

              {/* Decorative orbital ring */}
              <div className="absolute w-[340px] h-[340px] sm:w-[450px] sm:h-[450px] rounded-full border border-dashed border-brand-orange/30 pointer-events-none" />

              {/* Main Foreground Gourmet Hero Plate */}
              <motion.div
                style={{
                  transform: `translate3d(${mousePos.x * 0.7}px, ${mousePos.y * 0.7}px, 0)`,
                }}
                className="relative z-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full p-3 liquid-glass shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85"
                  alt="Black Truffle Wagyu Brioche Burger"
                  className="w-full h-full rounded-full object-cover shadow-2xl ring-4 ring-brand-orange/30"
                />
              </motion.div>

              {/* Floating Ingredient 1: Fresh Basil & Herb Leaf */}
              <motion.div
                animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 left-6 sm:left-10 z-10 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 backdrop-blur-md text-xs font-bold text-emerald-300 shadow-lg"
              >
                🌿 Fresh Genovese Basil
              </motion.div>

              {/* Floating Ingredient 2: Smoked Chili & Truffle */}
              <motion.div
                animate={{ y: [0, 12, 0], rotate: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 right-4 sm:right-8 z-10 px-3 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 backdrop-blur-md text-xs font-bold text-rose-300 shadow-lg"
              >
                🌶️ Calabrian Chili & Truffle
              </motion.div>

              {/* Floating Ingredient 3: Aged Gruyère */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -left-2 sm:left-0 z-10 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 backdrop-blur-md text-xs font-bold text-amber-300 shadow-lg"
              >
                🧀 24m Aged Gruyère
              </motion.div>

              {/* Floating Glass Card 1: ★ 4.9 Rating */}
              <motion.div
                style={{
                  transform: `translate3d(${-mousePos.x * 1.1}px, ${-mousePos.y * 1.1}px, 0)`,
                }}
                className="absolute top-4 right-2 sm:right-4 z-30 p-3.5 rounded-2xl liquid-glass border border-white/20 shadow-glass flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-950 flex items-center justify-center font-extrabold">
                  ★
                </div>
                <div>
                  <p className="text-xs font-extrabold">★ 4.9 Rating</p>
                  <p className="text-[10px] text-zinc-400">Popular Today • 1.4k orders</p>
                </div>
              </motion.div>

              {/* Floating Glass Card 2: 25–30 min + Free Delivery */}
              <motion.div
                style={{
                  transform: `translate3d(${mousePos.x * 1.2}px, ${-mousePos.y * 0.9}px, 0)`,
                }}
                className="absolute -bottom-2 left-2 sm:left-6 z-30 p-3.5 rounded-2xl liquid-glass border border-white/20 shadow-glass flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold">25–30 min</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold uppercase">
                      Free Delivery
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Live Thermal Pod Tracking</p>
                </div>
              </motion.div>

              {/* Floating Interactive Dish Price Card */}
              <motion.div
                onClick={() => foods[0] && setSelectedFoodModal(foods[0])}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer absolute bottom-16 -right-2 sm:right-0 z-30 p-3.5 rounded-2xl liquid-glass border border-brand-orange/40 shadow-glass"
              >
                <p className="text-[10px] uppercase tracking-wider text-brand-orange font-extrabold">
                  Kuro Wagyu & Craft
                </p>
                <p className="text-xs font-extrabold mt-0.5">Black Truffle Wagyu Burger</p>
                <div className="flex items-center justify-between gap-4 mt-1.5">
                  <span className="font-display font-extrabold text-sm text-amber-400">₹549</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand-orange text-white font-bold">
                    Quick View →
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ANIMATED CUISINE CATEGORIES (Circular Food Cutouts + Claymorphism)
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Curated Palates
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
              What are you craving tonight?
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveCategory('All');
              navigate('/menu');
            }}
            className="text-xs font-bold text-brand-orange hover:underline flex items-center gap-1"
          >
            View Complete 10-Course Index <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-4 pt-1">
          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory('All')}
            className={`group flex flex-col items-center gap-3 p-3.5 rounded-3xl min-w-[105px] border transition-all ${
              activeCategory === 'All'
                ? 'bg-gradient-to-b from-brand-orange to-brand-coral text-white border-brand-orange shadow-xl shadow-brand-orange/30'
                : 'bg-white dark:bg-charcoal-900 border-charcoal-900/10 dark:border-white/10 hover:border-brand-orange/50'
            }`}
          >
            <div className="w-16 h-16 rounded-full clay-badge bg-charcoal-950 flex items-center justify-center text-brand-orange">
              <Sparkles className="w-7 h-7" />
            </div>
            <div className="text-center">
              <p className="text-xs font-extrabold">All Dishes</p>
              <p className={`text-[10px] ${activeCategory === 'All' ? 'text-white/80' : 'text-zinc-400'}`}>
                140+ Curated
              </p>
            </div>
          </motion.button>

          {categories.map((cat) => {
            const isActive = activeCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <motion.button
                key={cat._id}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.name)}
                className={`group flex flex-col items-center gap-3 p-3.5 rounded-3xl min-w-[110px] border transition-all ${
                  isActive
                    ? 'bg-gradient-to-b from-brand-orange to-brand-coral text-white border-brand-orange shadow-xl shadow-brand-orange/30'
                    : 'bg-white dark:bg-charcoal-900 border-charcoal-900/10 dark:border-white/10 hover:border-brand-orange/50'
                }`}
              >
                <div className="relative w-16 h-16 rounded-full p-1 clay-badge bg-white/10 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-extrabold">{cat.name}</p>
                  <p className={`text-[10px] ${isActive ? 'text-white/80' : 'text-zinc-400'}`}>
                    {cat.itemCount} Dishes
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          4. SMART SEARCH & LOCATION DISCOVERY BAR
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl liquid-glass p-6 sm:p-8 border border-brand-orange/25 shadow-glass">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-4 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-brand-orange">
                  Active Thermal Dispatch Zone
                </p>
                <h3 className="font-display font-extrabold text-base sm:text-lg truncate">
                  {currentLocation.label}
                </h3>
                <button
                  onClick={() => setLocationModalOpen(true)}
                  className="text-xs text-zinc-400 hover:text-brand-orange underline"
                >
                  Change Delivery Address ({currentLocation.eta})
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                onClick={() => setSearchModalOpen(true)}
                className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/10 border border-charcoal-900/10 dark:border-white/15 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-brand-orange" />
                  <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-300 font-medium">
                    Search "Truffle Wagyu", "Burrata Pizza", "Butter Chicken"...
                  </span>
                </div>
                <kbd className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono text-zinc-400">⌘K</kbd>
              </button>
            </div>

            <div className="lg:col-span-3 flex items-center justify-end gap-2 flex-wrap">
              {['Under ₹299', 'Pure Veg', '20 Min'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => navigate('/menu')}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange hover:text-white border border-white/10 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ASYMMETRICAL BENTO DISCOVERY GRID ("Discover Something Delicious")
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Bento Discovery Architecture
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
              Discover something delicious
            </h2>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm">
            Handpicked collections tailored to time of day, culinary pedigree, and instant dispatch speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[220px]">
          {/* LARGE CARD (2x2): Featured Restaurant */}
          <motion.div
            whileHover={{ scale: 0.995 }}
            onClick={() => navigate('/restaurants')}
            className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden cursor-pointer group border border-white/10 shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
              alt="The Spice Room Atelier"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-[11px] font-extrabold uppercase tracking-wider">
                Featured Kitchen
              </span>
              <span className="px-3 py-1 rounded-full liquid-glass-pill text-white text-[11px] font-bold">
                ★ 4.9 (1.4k+)
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                North Indian • Royal Tandoor • New Delhi
              </p>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
                The Spice Room Atelier
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-md">
                18-hour slow-cooked Old Delhi Butter Chicken & live clove-smoked clay handis by Chef Ranveer Oberoi.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <span className="px-4 py-2 rounded-xl bg-white text-charcoal-950 font-extrabold text-xs inline-flex items-center gap-1.5">
                  Explore Kitchen <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-bold text-emerald-400">20% OFF up to ₹180</span>
              </div>
            </div>
          </motion.div>

          {/* MEDIUM CARD 1: 30 Minute Express Delivery */}
          <motion.div
            whileHover={{ y: -4 }}
            onClick={() => navigate('/menu')}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden cursor-pointer group border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
              alt="25 Minute Express"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute top-4 left-4 w-9 h-9 rounded-xl bg-amber-400 text-charcoal-950 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Speed Guarantee</span>
              <h4 className="font-display font-extrabold text-lg">25-Min Express</h4>
              <p className="text-[11px] text-zinc-300">Piping hot wood-fired pizzas</p>
            </div>
          </motion.div>

          {/* MEDIUM CARD 2: Chef Special */}
          <motion.div
            whileHover={{ y: -4 }}
            onClick={() => foods[4] && setSelectedFoodModal(foods[4])}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden cursor-pointer group border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=85"
              alt="Chef's Choice"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-purple-500/90 text-white text-[10px] font-extrabold uppercase">
              Chef's Choice
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h4 className="font-display font-extrabold text-lg">Lobster Tagliolini</h4>
              <p className="text-[11px] text-zinc-300">Squid ink pasta & saffron bisque</p>
            </div>
          </motion.div>

          {/* SMALL CARD 1: Under ₹299 Healthy Picks */}
          <motion.div
            whileHover={{ y: -4 }}
            onClick={() => foods[6] && setSelectedFoodModal(foods[6])}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden cursor-pointer group border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85"
              alt="Under 299 Healthy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-extrabold uppercase">
              Under ₹299
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h4 className="font-display font-extrabold text-lg">Healthy Poke Bowls</h4>
              <p className="text-[11px] text-zinc-300">Miso Avocado & Edamame • ₹289</p>
            </div>
          </motion.div>

          {/* SMALL CARD 2: Top Rated Desserts */}
          <motion.div
            whileHover={{ y: -4 }}
            onClick={() => foods[5] && setSelectedFoodModal(foods[5])}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden cursor-pointer group border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=85"
              alt="24K Gold Dessert"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-amber-400 text-charcoal-950 text-[10px] font-extrabold uppercase">
              ★ 4.9 Top Rated
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h4 className="font-display font-extrabold text-lg">24K Gold Sphere</h4>
              <p className="text-[11px] text-zinc-300">Valrhona Dark Ganache Pour</p>
            </div>
          </motion.div>

          {/* WIDE CARD (4 columns): Controlled Maximalism Weekend Offer Banner */}
          <motion.div
            whileHover={{ scale: 0.995 }}
            onClick={() => navigate('/offers')}
            className="md:col-span-4 relative rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-r from-brand-orange via-red-600 to-rose-700 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-2xl"
          >
            <div className="space-y-2 max-w-xl relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-[11px] font-extrabold uppercase tracking-widest">
                <span>🎉 WEEKEND GASTRONOMY FESTIVAL</span>
                <span>•</span>
                <span className="text-amber-300">CODE: WELCOME50</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                FLAT 50% OFF + FREE WHITE-GLOVE DELIVERY
              </h3>
              <p className="text-xs sm:text-sm text-white/90">
                Indulge in signature tasting menus this weekend. Zero thermal packaging fees on all orders above ₹199.
              </p>
            </div>
            <div className="relative z-10 flex items-center gap-4 shrink-0">
              <span className="px-6 py-3.5 rounded-2xl bg-white text-charcoal-950 font-display font-extrabold text-xs sm:text-sm shadow-xl">
                Claim Weekend Pass →
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          6. TRENDING FOODS SECTION
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Most Craved Right Now
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
              Trending Gourmet Dishes {activeCategory !== 'All' && `• ${activeCategory}`}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {activeCategory !== 'All' && (
              <button
                onClick={() => setActiveCategory('All')}
                className="px-3.5 py-2 rounded-xl bg-brand-orange/15 text-brand-orange text-xs font-bold"
              >
                Reset Filter ✕
              </button>
            )}
            <Link
              to="/menu"
              className="px-4 py-2 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange hover:text-white text-xs font-bold transition-colors"
            >
              View All Dishes →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTrendingFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      </section>

      {/* =====================================================================
          7. POPULAR RESTAURANTS SECTION
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Acclaimed Partner Kitchens
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
              Popular Restaurants Near You
            </h2>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-bold text-brand-orange hover:underline flex items-center gap-1"
          >
            Explore All Partner Kitchens <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((rest) => (
            <RestaurantCard
              key={rest._id}
              restaurant={rest}
              onSelect={() => navigate('/restaurants')}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          8. CHEF'S RECOMMENDATIONS CAROUSEL
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-charcoal-900 text-white p-6 sm:p-10 lg:p-12 border border-white/10 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 relative z-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">
                <ChefHat className="w-4 h-4" /> Michelin-Trained Curation
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
                Chef’s Signature Recommendations
              </h2>
            </div>
            <p className="text-xs text-zinc-400 max-w-xs">
              Plated with precision and accompanied by personal tasting notes from our executive chefs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            {chefRecommendedFoods.slice(0, 4).map((dish) => (
              <motion.div
                key={dish._id}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-center transition-all"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  onClick={() => setSelectedFoodModal(dish)}
                  className="w-full sm:w-40 h-44 sm:h-40 rounded-2xl object-cover cursor-pointer shrink-0"
                />
                <div className="flex-1 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={dish.chefAvatar}
                      alt={dish.chefName}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-orange"
                    />
                    <div>
                      <p className="text-xs font-bold text-white leading-none">{dish.chefName}</p>
                      <p className="text-[10px] text-brand-orange font-semibold mt-0.5">{dish.restaurantName}</p>
                    </div>
                  </div>

                  <h3
                    onClick={() => setSelectedFoodModal(dish)}
                    className="font-display font-extrabold text-lg leading-snug cursor-pointer hover:text-brand-orange transition-colors"
                  >
                    {dish.name}
                  </h3>

                  <p className="text-xs text-zinc-300 italic line-clamp-2">"{dish.chefNote}"</p>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-extrabold text-lg text-amber-400">₹{dish.price}</span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {dish.rating}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(dish, 1, dish.sizes?.[0]?.name || 'Regular', [])}
                      className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-brand-coral text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Dish
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FLASH DEALS SECTION (Controlled Maximalism + Live Countdown)
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-brand-orange/30 text-white p-6 sm:p-10 border border-brand-orange/30 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange text-white text-[11px] font-extrabold uppercase tracking-widest mb-2">
                <Flame className="w-3.5 h-3.5" /> Limited Batch Tonight
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
                Weekend Feast Flash Drops
              </h2>
            </div>

            {/* Live Countdown Box */}
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Ends In:</span>
              <div className="flex items-center gap-2 font-display font-extrabold text-xl sm:text-2xl">
                <span className="px-3.5 py-2 rounded-2xl liquid-glass text-brand-orange">{pad(timeLeft.hours)}</span>
                <span>:</span>
                <span className="px-3.5 py-2 rounded-2xl liquid-glass text-amber-400">{pad(timeLeft.minutes)}</span>
                <span>:</span>
                <span className="px-3.5 py-2 rounded-2xl liquid-glass text-rose-400">{pad(timeLeft.seconds)}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashDealFoods.slice(0, 4).map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10 & 11. WHY CHOOSE US + FOOD DELIVERY PROCESS
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
            The Crave Atelier Standard
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
            Engineered for Culinary Perfection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Curated Haute Kitchens',
              desc: 'Only the top 3% of artisanal restaurants pass our hygiene, ingredient sourcing, and culinary taste audits.',
              icon: Award,
              badge: 'Michelin-Caliber Standards',
            },
            {
              step: '02',
              title: 'Chef-Sealed Thermal Pods',
              desc: 'Every dish is packed in breathable ceramic-lined pods that preserve crispness while maintaining 68°C warmth.',
              icon: ShieldCheck,
              badge: 'Tamper-Proof Acoustic Seal',
            },
            {
              step: '03',
              title: '22-Minute Electric Fleet',
              desc: 'Dedicated white-glove riders on EVs navigate priority routes with live second-by-second telemetry.',
              icon: Truck,
              badge: 'Zero Emissions Dispatch',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                whileHover={{ y: -6 }}
                className="p-7 rounded-3xl liquid-glass border border-charcoal-900/10 dark:border-white/10 relative overflow-hidden"
              >
                <span className="font-display font-extrabold text-5xl text-brand-orange/15 absolute top-4 right-6">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-2xl clay-badge bg-gradient-to-br from-brand-orange to-rose-600 text-white flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-orange">
                  {item.badge}
                </span>
                <h3 className="font-display font-extrabold text-xl mt-1 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          12. CUSTOMER REVIEWS & CONNOISSEUR TESTIMONIALS
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Verified Patron Reviews
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
              Loved by Culinary Connoisseurs
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" /> 4.94 Average across 68,400+ Deliveries
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.slice(0, 4).map((rev) => (
            <motion.div
              key={rev._id}
              whileHover={{ y: -5 }}
              className="p-6 rounded-3xl liquid-glass border border-charcoal-900/10 dark:border-white/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-extrabold">
                    {'★★★★★'} <span className="ml-1 text-white">{rev.rating}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                    Verified Order
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-charcoal-900/10 dark:border-white/10">
                <p className="text-[11px] font-bold text-brand-orange truncate mb-2">
                  Ordered: {rev.orderedFood}
                </p>
                <div className="flex items-center gap-2.5">
                  <img src={rev.userAvatar} alt={rev.userName} className="w-9 h-9 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold truncate">{rev.userName}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{rev.userRole}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          13. MOBILE APP PROMOTION (Floating Phone Mockups)
      ====================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 text-white p-8 sm:p-12 border border-white/15 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-xs font-extrabold uppercase tracking-widest">
                iOS & Android Companion
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
                Your favorite food, <br />
                <span className="text-brand-orange">one tap away.</span>
              </h2>
              <p className="text-sm text-zinc-300 max-w-lg leading-relaxed">
                Track your rider on our 3D telemetry map, unlock Apple Pay & Stripe 1-tap checkout, and earn 2x
                FoodCoins on every in-app order.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => addToast('iOS App Store link copied to clipboard!', 'success')}
                  className="px-5 py-3 rounded-2xl bg-white text-charcoal-950 font-display font-extrabold text-xs flex items-center gap-2.5 shadow-lg hover:scale-105 transition-transform"
                >
                  <Smartphone className="w-4 h-4 text-brand-orange" />
                  <div className="text-left">
                    <span className="block text-[9px] uppercase text-zinc-500">Download on the</span>
                    <span className="text-xs font-extrabold">App Store (iOS)</span>
                  </div>
                </button>
                <button
                  onClick={() => addToast('Google Play Store link copied to clipboard!', 'success')}
                  className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-display font-extrabold text-xs flex items-center gap-2.5 transition-all"
                >
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <div className="text-left">
                    <span className="block text-[9px] uppercase text-zinc-400">Get it on</span>
                    <span className="text-xs font-extrabold">Google Play</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right: Floating Dual Interactive Phone Mockups */}
            <div className="lg:col-span-5 flex items-center justify-center gap-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-48 sm:w-56 rounded-[32px] bg-charcoal-950 p-3 border-2 border-white/20 shadow-2xl"
              >
                <div className="rounded-[24px] overflow-hidden bg-charcoal-900 p-3 space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="font-bold text-brand-orange">LIVE RADAR</span>
                    <span>14 mins</span>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
                    alt="App Screen"
                    className="w-full h-28 rounded-2xl object-cover"
                  />
                  <div className="p-2.5 rounded-xl bg-white/5 space-y-1">
                    <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Rider On The Way
                    </p>
                    <p className="text-xs font-bold truncate">Truffle Wagyu Burger</p>
                    <p className="text-[10px] text-zinc-400">Aarav Khanna • Ather 450X</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
