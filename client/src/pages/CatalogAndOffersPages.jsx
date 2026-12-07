import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Flame,
  Star,
  Clock,
  Tag,
  Copy,
  Check,
  Heart,
  Utensils,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { FoodCard, RestaurantCard } from '../components/FoodAndRestaurantCards';

export function MenuPage() {
  const { foods, categories, activeCategory, setActiveCategory } = useAppStore();
  const [search, setSearch] = useState('');
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [onlyBestSeller, setOnlyBestSeller] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  let filtered = [...foods];
  if (activeCategory !== 'All') {
    filtered = filtered.filter((f) => f.category.toLowerCase() === activeCategory.toLowerCase());
  }
  if (onlyVeg) filtered = filtered.filter((f) => f.isVeg);
  if (onlyBestSeller) filtered = filtered.filter((f) => f.isBestSeller);
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.restaurantName.toLowerCase().includes(q)
    );
  }
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl liquid-glass p-6 sm:p-10 border border-white/15 relative overflow-hidden">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
            Full Culinary Index
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl">
            Gourmet Menu & Tasting Plates
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Filter by dietary preference, preparation time, or culinary category. Click any dish to customize size &
            add-ons.
          </p>
        </div>

        {/* Search + Neumorphic Mini Filter Controls */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-brand-orange absolute left-4 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes, ingredients, or kitchen..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
            />
          </div>

          <div className="lg:col-span-7 flex flex-wrap items-center gap-3 justify-start lg:justify-end">
            <button
              onClick={() => setOnlyVeg(!onlyVeg)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                onlyVeg
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : 'neu-control border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              ● Pure Veg Only
            </button>

            <button
              onClick={() => setOnlyBestSeller(!onlyBestSeller)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                onlyBestSeller
                  ? 'bg-amber-400 text-charcoal-950 border-amber-400'
                  : 'neu-control border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              ★ Bestsellers
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-charcoal-900/10 dark:bg-charcoal-900 border border-white/10 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Selector Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-4 py-2 rounded-full text-xs font-extrabold shrink-0 transition-all ${
            activeCategory === 'All'
              ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30'
              : 'liquid-glass hover:border-brand-orange/40'
          }`}
        >
          All Categories ({foods.length})
        </button>
        {categories.map((c) => (
          <button
            key={c._id}
            onClick={() => setActiveCategory(c.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold shrink-0 transition-all ${
              activeCategory.toLowerCase() === c.name.toLowerCase()
                ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30'
                : 'liquid-glass hover:border-brand-orange/40'
            }`}
          >
            <img src={c.image} alt={c.name} className="w-5 h-5 rounded-full object-cover" />
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      {/* Dishes Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-3xl liquid-glass border border-white/10">
          <div className="w-16 h-16 rounded-2xl clay-badge bg-brand-orange text-white flex items-center justify-center mx-auto mb-4">
            <Utensils className="w-8 h-8" />
          </div>
          <h3 className="font-display font-extrabold text-xl">No Matching Dishes Found</h3>
          <p className="text-xs text-zinc-400 mt-1">Try clearing your filters or selecting "All Categories".</p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setOnlyVeg(false);
              setOnlyBestSeller(false);
              setSearch('');
            }}
            className="mt-4 px-5 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-bold"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
}

export function RestaurantsPage() {
  const { restaurants, foods } = useAppStore();
  const [selectedRest, setSelectedRest] = useState(null);
  const [query, setQuery] = useState('');

  const filteredRests = restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.some((c) => c.toLowerCase().includes(query.toLowerCase()))
  );

  const restDishes = selectedRest
    ? foods.filter((f) => f.restaurantId === selectedRest._id || f.restaurantName === selectedRest.name)
    : [];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
      <div className="rounded-3xl liquid-glass p-6 sm:p-10 border border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
            Partner Establishments
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
            Acclaimed Restaurants & Ateliers
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xl">
            Every restaurant is vetted for culinary excellence, sustainable ingredients, and thermal-pod readiness.
          </p>
        </div>
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 text-brand-orange absolute left-4 top-3.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by restaurant or cuisine..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-charcoal-900/5 dark:bg-white/5 border border-white/15 text-xs focus:outline-none focus:border-brand-orange"
          />
        </div>
      </div>

      {/* Selected Restaurant Quick-View Banner */}
      {selectedRest && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl liquid-glass p-6 sm:p-8 border border-brand-orange/40 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-4">
              <img src={selectedRest.image} alt={selectedRest.name} className="w-16 h-16 rounded-2xl object-cover" />
              <div>
                <span className="text-xs font-bold text-brand-orange">{selectedRest.address}</span>
                <h2 className="font-display font-extrabold text-2xl">{selectedRest.name} — Signature Menu</h2>
                <p className="text-xs text-zinc-400">
                  Executive Chef: {selectedRest.chefName} • ★ {selectedRest.rating} ({selectedRest.deliveryTime})
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedRest(null)}
              className="px-4 py-2 rounded-xl bg-white/10 text-xs font-bold self-start sm:self-auto"
            >
              Close Menu ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restDishes.map((dish) => (
              <FoodCard key={dish._id} food={dish} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Restaurant Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRests.map((rest) => (
          <RestaurantCard key={rest._id} restaurant={rest} onSelect={(r) => setSelectedRest(r)} />
        ))}
      </div>
    </div>
  );
}

export function OffersPage() {
  const { coupons, applyCouponCode, addToast, foods } = useAppStore();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopyAndApply = async (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    await applyCouponCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
      {/* Controlled Maximalism Promotional Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-brand-orange via-red-600 to-rose-700 p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-md text-xs font-extrabold uppercase tracking-widest">
            ⚡ Controlled Maximalism • Exclusive Privileges
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-6xl leading-none">
            ATELIER VOUCHERS & FLASH PRIVILEGES
          </h1>
          <p className="text-sm text-white/90">
            Click any voucher below to automatically apply it to your culinary bag at checkout.
          </p>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coupons.map((c) => (
          <motion.div
            key={c._id}
            whileHover={{ y: -5 }}
            className="rounded-3xl liquid-glass p-6 sm:p-8 border border-white/15 flex flex-col justify-between gap-6 relative overflow-hidden"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-extrabold uppercase tracking-widest">
                  {c.badgeText}
                </span>
                <span className="text-xs text-zinc-400">Min. Order ₹{c.minOrderAmount}</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl">{c.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{c.description}</p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="px-4 py-2 rounded-xl bg-charcoal-900/10 dark:bg-white/10 border border-dashed border-brand-orange font-mono font-extrabold text-sm tracking-widest text-brand-orange">
                {c.code}
              </div>
              <button
                onClick={() => handleCopyAndApply(c.code)}
                className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-coral text-white text-xs font-extrabold flex items-center gap-2 transition-colors"
              >
                {copiedCode === c.code ? (
                  <>
                    <Check className="w-4 h-4" /> Applied to Bag
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy & Apply
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Flash Deals Dish Grid */}
      <div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-6">
          Tonight's Discounted Tasting Plates
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {foods.slice(0, 4).map((f) => (
            <FoodCard key={f._id} food={f} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function FavoritesPage() {
  const { foods, restaurants, favoriteFoods, favoriteRestaurants } = useAppStore();

  const savedDishes = foods.filter((f) => favoriteFoods.includes(f._id));
  const savedKitchens = restaurants.filter((r) => favoriteRestaurants.includes(r._id));

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-rose-500">
          Personal Collection
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
          Your Saved Favorites ♥
        </h1>
      </div>

      {/* Saved Dishes */}
      <div className="space-y-5">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl">
          Favorite Dishes ({savedDishes.length})
        </h2>
        {savedDishes.length === 0 ? (
          <div className="p-12 rounded-3xl liquid-glass text-center">
            <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3" />
            <p className="font-bold">No favorite dishes saved yet</p>
            <p className="text-xs text-zinc-400 mt-1">Tap the heart icon on any dish card to build your private wishlist.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedDishes.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}
      </div>

      {/* Saved Kitchens */}
      <div className="space-y-5">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl">
          Favorite Restaurants ({savedKitchens.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedKitchens.map((rest) => (
            <RestaurantCard key={rest._id} restaurant={rest} />
          ))}
        </div>
      </div>
    </div>
  );
}
