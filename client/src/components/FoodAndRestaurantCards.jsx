import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Plus, SlidersHorizontal, Clock, MapPin, Eye, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function FoodCard({ food }) {
  const { addToCart, setSelectedFoodModal, favoriteFoods, toggleFavoriteFood } = useAppStore();
  const [hovered, setHovered] = useState(false);
  const isFav = favoriteFoods.includes(food._id);

  return (
    <motion.div
      layout
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl bg-white dark:bg-charcoal-900/90 border border-charcoal-900/8 dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange/40 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Dish Image Container */}
      <div
        onClick={() => setSelectedFoodModal(food)}
        className="relative h-56 overflow-hidden cursor-pointer bg-charcoal-800"
      >
        <motion.img
          src={food.image}
          alt={food.name}
          animate={{ scale: hovered ? 1.08 : 1, y: hovered ? -4 : 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

        {/* Veg / Non-Veg + Best Seller Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md flex items-center gap-1 ${
              food.isVeg ? 'bg-emerald-500/90 text-white' : 'bg-rose-600/90 text-white'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            {food.isVeg ? 'Veg' : 'Non-Veg'}
          </span>

          {food.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-charcoal-950 shadow-md">
              ★ Bestseller
            </span>
          )}
        </div>

        {/* Heart Favorite Button */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavoriteFood(food._id, food.name);
          }}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full liquid-glass-pill flex items-center justify-center text-white hover:scale-110 transition-transform"
          aria-label="Save dish to favorites"
        >
          <Heart className={`w-4 h-4 transition-colors ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </motion.button>

        {/* Bottom Glass Overlay: Rating & Ingredients Preview on Hover */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between">
          <div className="px-2.5 py-1 rounded-xl liquid-glass-pill text-white text-xs font-bold flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{food.rating}</span>
            <span className="text-[10px] text-zinc-300">({food.reviewCount || 120})</span>
          </div>

          <span className="px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md text-[11px] font-semibold text-zinc-200 flex items-center gap-1">
            <Clock className="w-3 h-3 text-brand-orange" /> {food.prepTime || '20 min'}
          </span>
        </div>

        {/* Hover Ingredients Preview Pill */}
        {food.ingredients?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
            className="absolute inset-x-3 bottom-12 p-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 pointer-events-none"
          >
            <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">Key Notes</p>
            <p className="text-[11px] text-white truncate">{food.ingredients.join(' • ')}</p>
          </motion.div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-brand-orange uppercase tracking-wider mb-1">
            <span className="truncate">{food.restaurantName}</span>
            <button
              onClick={() => setSelectedFoodModal(food)}
              className="text-zinc-400 hover:text-brand-orange flex items-center gap-1 shrink-0"
            >
              <SlidersHorizontal className="w-3 h-3" /> Customize
            </button>
          </div>

          <h3
            onClick={() => setSelectedFoodModal(food)}
            className="font-display font-extrabold text-base sm:text-lg leading-snug cursor-pointer group-hover:text-brand-orange transition-colors line-clamp-1"
          >
            {food.name}
          </h3>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
            {food.description}
          </p>
        </div>

        {/* Price & Expanding Add Button */}
        <div className="pt-4 mt-4 border-t border-charcoal-900/8 dark:border-white/10 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold text-xl">₹{food.price}</span>
              {food.originalPrice && (
                <span className="text-xs text-zinc-400 line-through font-medium">₹{food.originalPrice}</span>
              )}
            </div>
            <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
              +{Math.round(food.price * 0.1)} FoodCoins
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.93 }}
              onClick={() => addToCart(food, 1, food.sizes?.[0]?.name || 'Regular', [])}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-orange to-brand-coral text-white font-display font-bold text-xs flex items-center gap-1.5 shadow-md shadow-brand-orange/25 group-hover:px-5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>{hovered ? 'Add to Bag' : 'Add'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function RestaurantCard({ restaurant, onSelect }) {
  const { favoriteRestaurants, toggleFavoriteRestaurant } = useAppStore();
  const isFav = favoriteRestaurants.includes(restaurant._id);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl bg-white dark:bg-charcoal-900/90 border border-charcoal-900/8 dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange/40 transition-all duration-300"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        {/* Offer Ribbon */}
        {restaurant.offer && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-brand-orange to-rose-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> {restaurant.offer}
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavoriteRestaurant(restaurant._id, restaurant.name);
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full liquid-glass-pill flex items-center justify-center text-white hover:scale-110 transition-transform"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </button>

        {/* Bottom Glass Metadata on Image */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange block">
              {restaurant.priceRange || '₹₹₹'} • {restaurant.address}
            </span>
            <h3 className="font-display font-extrabold text-xl leading-tight mt-0.5">{restaurant.name}</h3>
          </div>
          <div className="px-2.5 py-1 rounded-xl bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-1 shrink-0 shadow">
            <Star className="w-3.5 h-3.5 fill-white" /> {restaurant.rating}
          </div>
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-300 truncate">
          {Array.isArray(restaurant.cuisine) ? restaurant.cuisine.join(' • ') : restaurant.cuisine}
        </p>

        <div className="mt-4 pt-3.5 border-t border-charcoal-900/8 dark:border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-orange" /> {restaurant.deliveryTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> {restaurant.distance}
            </span>
          </div>

          <span className="text-xs font-extrabold text-emerald-500">
            {restaurant.deliveryFee === 0 ? 'FREE DELIVERY' : `₹${restaurant.deliveryFee} Fee`}
          </span>
        </div>

        {onSelect && (
          <button
            onClick={() => onSelect(restaurant)}
            className="mt-4 w-full py-2.5 rounded-xl bg-charcoal-900/5 dark:bg-white/5 hover:bg-brand-orange hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View Tasting Menu
          </button>
        )}
      </div>
    </motion.div>
  );
}
