import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Flame,
  Clock,
  ArrowUpRight,
  Star,
  MapPin,
  Navigation,
  CheckCircle2,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function SearchModal() {
  const {
    isSearchModalOpen,
    setSearchModalOpen,
    foods,
    restaurants,
    categories,
    setSelectedFoodModal,
    setActiveCategory,
  } = useAppStore();

  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([
    'Black Truffle Wagyu Burger',
    'Burrata Sourdough Pizza',
    'Smoked Butter Chicken',
    '24K Gold Sphere',
  ]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchModalOpen]);

  const q = query.toLowerCase().trim();
  const filteredFoods = q
    ? foods.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.restaurantName.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      )
    : foods.slice(0, 4);

  const filteredRestaurants = q
    ? restaurants.filter(
        (r) => r.name.toLowerCase().includes(q) || r.cuisine.some((c) => c.toLowerCase().includes(q))
      )
    : restaurants.slice(0, 3);

  const popularTags = ['Truffle Burger', 'Neapolitan Pizza', 'Awadhi Biryani', 'Under ₹299', 'Vegan Bowls', 'Desserts'];

  return (
    <AnimatePresence>
      {isSearchModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl liquid-glass overflow-hidden border border-white/15 shadow-2xl"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-charcoal-900/10 dark:border-white/10">
              <Search className="w-5 h-5 text-brand-orange shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gourmet dishes, Michelin-inspired kitchens, or ingredients..."
                className="w-full bg-transparent text-base sm:text-lg font-medium text-charcoal-950 dark:text-white placeholder-zinc-400 focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-xs text-zinc-400 hover:text-white px-2 py-1 rounded-lg bg-white/5"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setSearchModalOpen(false)}
                className="p-2 rounded-xl bg-charcoal-900/5 dark:bg-white/10 hover:bg-brand-orange hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[72vh] overflow-y-auto p-6 space-y-6">
              {/* Popular & Recent Searches */}
              {!q && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-brand-orange" /> Popular Cravings
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {popularTags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setQuery(tag)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange hover:text-white border border-charcoal-900/10 dark:border-white/10 transition-all"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" /> Recent Searches
                    </p>
                    <div className="space-y-1.5">
                      {recentSearches.map((item) => (
                        <button
                          key={item}
                          onClick={() => setQuery(item)}
                          className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white/5 transition-colors"
                        >
                          <span>{item}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Category Pills */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  Explore Cuisines
                </p>
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => {
                        setActiveCategory(cat.name);
                        setSearchModalOpen(false);
                        navigate('/menu');
                      }}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange/20 border border-white/10 shrink-0 transition-all"
                    >
                      <img src={cat.image} alt={cat.name} className="w-5 h-5 rounded-full object-cover" />
                      <span className="text-xs font-bold">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Matching Dishes */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {q ? `Matching Dishes (${filteredFoods.length})` : 'Signature Dishes'}
                  </p>
                </div>
                {filteredFoods.length === 0 ? (
                  <div className="text-center py-8 rounded-2xl bg-white/5 border border-white/10">
                    <Utensils className="w-8 h-8 text-brand-orange mx-auto mb-2 opacity-80" />
                    <p className="text-sm font-bold">No dishes matched "{query}"</p>
                    <p className="text-xs text-zinc-400 mt-1">Try searching for Pizza, Wagyu, Butter Chicken, or Desserts.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredFoods.slice(0, 6).map((food) => (
                      <div
                        key={food._id}
                        onClick={() => {
                          setSearchModalOpen(false);
                          setSelectedFoodModal(food);
                        }}
                        className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.04] hover:bg-brand-orange/10 border border-charcoal-900/10 dark:border-white/10 cursor-pointer transition-all group"
                      >
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-16 h-16 rounded-xl object-cover group-hover:scale-105 transition-transform shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-brand-orange font-bold truncate">{food.restaurantName}</p>
                          <h4 className="text-sm font-bold truncate group-hover:text-brand-orange transition-colors">
                            {food.name}
                          </h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs font-extrabold">₹{food.price}</span>
                            <span className="text-[11px] text-amber-400 flex items-center gap-0.5 font-bold">
                              <Star className="w-3 h-3 fill-amber-400" /> {food.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Matching Restaurants */}
              {filteredRestaurants.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    Curated Kitchens
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {filteredRestaurants.map((rest) => (
                      <div
                        key={rest._id}
                        onClick={() => {
                          setSearchModalOpen(false);
                          navigate('/restaurants');
                        }}
                        className="p-3 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.04] hover:bg-white/10 border border-white/10 cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-2.5">
                          <img src={rest.image} alt={rest.name} className="w-11 h-11 rounded-xl object-cover" />
                          <div className="min-w-0">
                            <h5 className="text-xs font-bold truncate">{rest.name}</h5>
                            <p className="text-[11px] text-zinc-400 truncate">{rest.deliveryTime} • ★ {rest.rating}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LocationModal() {
  const { isLocationModalOpen, setLocationModalOpen, locations, currentLocation, selectLocation } = useAppStore();
  const [customArea, setCustomArea] = useState('');

  const handleCustomLocation = (e) => {
    e.preventDefault();
    if (!customArea.trim()) return;
    selectLocation({
      id: `loc_${Date.now()}`,
      label: customArea.trim(),
      sublabel: 'Priority Thermal Delivery Zone • Delhi NCR',
      eta: '20–26 min',
      type: 'Custom',
    });
    setCustomArea('');
  };

  return (
    <AnimatePresence>
      {isLocationModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLocationModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl liquid-glass p-6 sm:p-8 border border-white/15 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl">Delivery Destination</h3>
                  <p className="text-xs text-zinc-400">Real-time thermal fleet routing for your address</p>
                </div>
              </div>
              <button
                onClick={() => setLocationModalOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* GPS Instant Detect */}
            <button
              onClick={() =>
                selectLocation({
                  id: 'loc_gps',
                  label: 'Delhi NCR • Connaught Place Inner Circle',
                  sublabel: 'GPS Live Pinpoint • Zero Delivery Fee Zone',
                  eta: '16–20 min',
                  type: 'GPS',
                })
              }
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-brand-orange/20 to-brand-coral/10 border border-brand-orange/40 hover:border-brand-orange transition-all mb-5 group"
            >
              <div className="flex items-center gap-3">
                <Navigation className="w-5 h-5 text-brand-orange group-hover:rotate-45 transition-transform" />
                <div className="text-left">
                  <p className="text-sm font-bold text-brand-orange">Use Current GPS Location</p>
                  <p className="text-xs text-zinc-400">Instant pinpoint accuracy across Delhi NCR</p>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-brand-orange" />
            </button>

            {/* Enter custom address */}
            <form onSubmit={handleCustomLocation} className="flex gap-2 mb-6">
              <input
                type="text"
                value={customArea}
                onChange={(e) => setCustomArea(e.target.value)}
                placeholder="Enter sector, enclave, or landmark..."
                className="flex-1 px-4 py-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
              />
              <button
                type="submit"
                className="px-4 py-3 rounded-xl bg-brand-orange text-white text-xs font-bold hover:bg-brand-coral transition-colors"
              >
                Set Area
              </button>
            </form>

            {/* Saved Addresses */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Saved & Recent Locations</p>
              {locations.map((loc) => {
                const active = currentLocation.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => selectLocation(loc)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-brand-orange/15 border-brand-orange'
                        : 'bg-charcoal-900/5 dark:bg-white/[0.03] border-charcoal-900/10 dark:border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold uppercase">
                          {loc.type}
                        </span>
                        <span className="text-sm font-bold">{loc.label}</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{loc.sublabel}</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <span className="text-xs font-bold text-emerald-400 block">{loc.eta}</span>
                      {active && <CheckCircle2 className="w-4 h-4 text-brand-orange inline-block mt-1" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
