import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Star,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  Tag,
  Sparkles,
  Check,
  ArrowRight,
  Truck,
  Heart,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function FoodDetailModal() {
  const { selectedFoodModal, setSelectedFoodModal, addToCart, favoriteFoods, toggleFavoriteFood } = useAppStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Regular');
  const [selectedAddons, setSelectedAddons] = useState([]);

  useEffect(() => {
    if (selectedFoodModal) {
      setQuantity(1);
      setSelectedSize(selectedFoodModal.sizes?.[0]?.name || 'Regular');
      setSelectedAddons([]);
    }
  }, [selectedFoodModal]);

  if (!selectedFoodModal) return null;

  const food = selectedFoodModal;
  const isFav = favoriteFoods.includes(food._id);

  const sizeObj = (food.sizes || []).find((s) => s.name === selectedSize);
  const sizeDelta = sizeObj ? Number(sizeObj.priceDelta || 0) : 0;
  const addonTotal = selectedAddons.reduce((acc, a) => acc + Number(a.price || 0), 0);
  const unitPrice = Number(food.price) + sizeDelta + addonTotal;
  const finalPrice = unitPrice * quantity;

  const toggleAddon = (addon) => {
    const exists = selectedAddons.some((a) => a.name === addon.name);
    if (exists) {
      setSelectedAddons(selectedAddons.filter((a) => a.name !== addon.name));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedFoodModal(null)}
        className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl rounded-3xl liquid-glass overflow-hidden border border-white/15 shadow-2xl my-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Column */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-charcoal-900">
              <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-md ${
                    food.isVeg ? 'bg-emerald-500/90 text-white' : 'bg-rose-600/90 text-white'
                  }`}
                >
                  {food.isVeg ? '● Pure Veg' : '▲ Non-Veg'}
                </span>
                {food.isBestSeller && (
                  <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase bg-amber-400 text-charcoal-950">
                    ★ Bestseller
                  </span>
                )}
              </div>

              <button
                onClick={() => toggleFavoriteFood(food._id, food.name)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
              </button>

              {/* Bottom Chef Note on Photo */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl liquid-glass-pill text-white">
                <div className="flex items-center gap-2.5">
                  <img
                    src={
                      food.chefAvatar ||
                      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80'
                    }
                    alt={food.chefName || 'Chef'}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-orange"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-brand-orange font-bold">
                      {food.restaurantName}
                    </p>
                    <p className="text-xs font-medium text-zinc-200 line-clamp-2">
                      "{food.chefNote || 'Crafted fresh to order using sustainably sourced heirloom produce.'}"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Customization & Details Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 max-h-[82vh] overflow-y-auto flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-orange mb-1">
                      <span>{food.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" /> {food.rating} ({food.reviewCount || 180} reviews)
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <Clock className="w-3.5 h-3.5" /> {food.prepTime || '20–25 min'}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">{food.name}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedFoodModal(null)}
                    className="p-2 rounded-xl bg-charcoal-900/10 dark:bg-white/10 hover:bg-brand-orange hover:text-white transition-colors shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">{food.description}</p>

                {/* Ingredients Pills */}
                {food.ingredients?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                      Key Artisanal Ingredients
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {food.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nutrition Bar */}
                {food.nutrition && (
                  <div className="grid grid-cols-4 gap-2 mt-4 p-3 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.03] border border-charcoal-900/10 dark:border-white/10 text-center">
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-semibold">Calories</p>
                      <p className="text-xs font-extrabold text-brand-orange">{food.nutrition.calories} kcal</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-semibold">Protein</p>
                      <p className="text-xs font-extrabold">{food.nutrition.protein}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-semibold">Carbs</p>
                      <p className="text-xs font-extrabold">{food.nutrition.carbs}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-semibold">Healthy Fats</p>
                      <p className="text-xs font-extrabold">{food.nutrition.fat}</p>
                    </div>
                  </div>
                )}

                {/* Choose Portion Size */}
                {food.sizes?.length > 0 && (
                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider">Choose Portion Size</p>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-brand-orange/15 text-brand-orange font-bold">
                        Required
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {food.sizes.map((s) => {
                        const active = selectedSize === s.name;
                        return (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setSelectedSize(s.name)}
                            className={`p-3 rounded-xl border text-left transition-all ${
                              active
                                ? 'bg-brand-orange/15 border-brand-orange'
                                : 'bg-charcoal-900/5 dark:bg-white/[0.03] border-charcoal-900/10 dark:border-white/10 hover:border-white/25'
                            }`}
                          >
                            <p className="text-xs font-bold truncate">{s.name}</p>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {s.priceDelta > 0 ? `+ ₹${s.priceDelta}` : 'Included'}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Gourmet Add-Ons */}
                {food.addons?.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider mb-2.5">
                      Chef’s Gourmet Add-Ons (Optional)
                    </p>
                    <div className="space-y-2">
                      {food.addons.map((addon) => {
                        const checked = selectedAddons.some((a) => a.name === addon.name);
                        return (
                          <button
                            key={addon.name}
                            type="button"
                            onClick={() => toggleAddon(addon)}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs transition-all ${
                              checked
                                ? 'bg-brand-orange/15 border-brand-orange'
                                : 'bg-charcoal-900/5 dark:bg-white/[0.03] border-charcoal-900/10 dark:border-white/10'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-4 h-4 rounded flex items-center justify-center border ${
                                  checked ? 'bg-brand-orange border-brand-orange text-white' : 'border-zinc-500'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </div>
                              <span className="font-semibold">{addon.name}</span>
                            </div>
                            <span className="font-bold text-brand-orange">+ ₹{addon.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Action Bar with Neumorphic Quantity Control */}
              <div className="pt-4 border-t border-charcoal-900/10 dark:border-white/10 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-3 px-3 py-2 rounded-2xl neu-control bg-charcoal-900/5 dark:bg-charcoal-900">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-xl bg-white/10 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-display font-extrabold text-base">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-xl bg-white/10 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(food, quantity, selectedSize, selectedAddons)}
                  className="w-full flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-brand-orange via-brand-coral to-red-600 text-white font-display font-extrabold text-sm flex items-center justify-between shadow-xl shadow-brand-orange/30 hover:scale-[1.01] transition-transform"
                >
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Add to Atelier Bag
                  </span>
                  <span className="text-base">₹{finalPrice}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
  } = useAppStore();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeDeliveryThreshold = 699;
  const amountForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const deliveryFee = subtotal === 0 ? 0 : subtotal >= freeDeliveryThreshold ? 0 : 49;
  const discount = appliedCoupon ? Math.min(appliedCoupon.discountAmount, subtotal) : 0;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = Math.max(0, subtotal + deliveryFee + tax - discount);
  const totalSaved = discount + (subtotal >= freeDeliveryThreshold ? 49 : 0);

  const handleApplyPromo = async (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    await applyCouponCode(promoInput);
    setPromoInput('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md liquid-glass border-l border-white/15 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 border-b border-charcoal-900/10 dark:border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-lg">Your Culinary Bag</h3>
                    <p className="text-xs text-zinc-400">
                      {cart.reduce((s, i) => s + i.quantity, 0)} gourmet items selected
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-xl bg-charcoal-900/10 dark:bg-white/10 hover:bg-brand-orange hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Delivery Progress Bar */}
              <div className="mt-4 p-3 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.04] border border-charcoal-900/10 dark:border-white/10">
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-brand-orange" />
                    {amountForFreeDelivery > 0 ? (
                      <>
                        Add <span className="text-brand-orange">₹{amountForFreeDelivery}</span> more for FREE Delivery
                      </>
                    ) : (
                      <span className="text-emerald-400">Unlocked FREE White-Glove Thermal Delivery!</span>
                    )}
                  </span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-charcoal-900/10 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    className="h-full bg-gradient-to-r from-brand-orange via-amber-400 to-emerald-400 rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Body Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 rounded-3xl clay-badge bg-gradient-to-br from-brand-orange to-rose-600 flex items-center justify-center text-white mb-4">
                    <ShoppingBag className="w-9 h-9" />
                  </div>
                  <h4 className="font-display font-extrabold text-xl">Your Bag Feels Light</h4>
                  <p className="text-xs text-zinc-400 max-w-xs mt-1.5">
                    Explore our chef-curated tasting menus, sourdough pizzas, and Awadhi biryanis.
                  </p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/menu');
                    }}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-bold"
                  >
                    Explore Gourmet Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Savings Banner */}
                  {totalSaved > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-between"
                    >
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> You saved ₹{totalSaved} on this order!
                      </span>
                      <span className="uppercase tracking-wider text-[10px]">Atelier Perk</span>
                    </motion.div>
                  )}

                  {/* Cart Items List */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <motion.div
                        layout
                        key={item.cartItemId}
                        className="p-3.5 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.04] border border-charcoal-900/10 dark:border-white/10 flex gap-3.5 items-center"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-orange truncate">
                            {item.restaurantName}
                          </p>
                          <h4 className="text-xs font-bold truncate">{item.name}</h4>
                          <p className="text-[11px] text-zinc-400 truncate">
                            {item.size}
                            {item.addons?.length > 0 && ` • +${item.addons.length} add-ons`}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs font-extrabold">₹{item.price * item.quantity}</span>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg neu-control bg-charcoal-900/10 dark:bg-charcoal-900">
                                <button
                                  onClick={() => updateCartQuantity(item.cartItemId, -1)}
                                  className="w-5 h-5 rounded bg-white/10 hover:bg-brand-orange hover:text-white flex items-center justify-center text-xs"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQuantity(item.cartItemId, 1)}
                                  className="w-5 h-5 rounded bg-white/10 hover:bg-brand-orange hover:text-white flex items-center justify-center text-xs"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.cartItemId)}
                                className="p-1.5 text-zinc-400 hover:text-rose-500 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Promo Code Box */}
                  <div className="p-3.5 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.03] border border-charcoal-900/10 dark:border-white/10">
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-emerald-400" />
                          <div>
                            <p className="text-xs font-extrabold text-emerald-400">{appliedCoupon.code} APPLIED</p>
                            <p className="text-[11px] text-zinc-400">Instant savings of ₹{discount}</p>
                          </div>
                        </div>
                        <button
                          onClick={removeCoupon}
                          className="text-xs font-bold text-rose-400 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Try WELCOME50 or WEEKEND20"
                          className="flex-1 px-3 py-2 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-white/10 text-xs uppercase font-bold focus:outline-none focus:border-brand-orange"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-xl bg-brand-orange text-white text-xs font-bold"
                        >
                          Apply
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Bill Breakdown */}
                  <div className="p-4 rounded-2xl bg-charcoal-900/5 dark:bg-white/[0.03] border border-charcoal-900/10 dark:border-white/10 space-y-2 text-xs">
                    <div className="flex justify-between text-zinc-400">
                      <span>Item Subtotal</span>
                      <span className="font-semibold text-charcoal-950 dark:text-white">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Thermal Fleet Delivery</span>
                      <span className="font-semibold text-emerald-400">
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                      </span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-semibold">
                        <span>Atelier Promo Discount</span>
                        <span>- ₹{discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-zinc-400">
                      <span>GST & Packaging Charges (5%)</span>
                      <span className="font-semibold text-charcoal-950 dark:text-white">₹{tax}</span>
                    </div>
                    <div className="pt-2.5 border-t border-white/10 flex justify-between text-sm font-display font-extrabold">
                      <span>Grand Total</span>
                      <span className="text-brand-orange text-base">₹{total}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-charcoal-900/10 dark:border-white/10">
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-brand-orange via-brand-coral to-red-600 text-white font-display font-extrabold text-sm flex items-center justify-between shadow-xl shadow-brand-orange/30 hover:scale-[1.01] transition-transform"
                >
                  <span>Proceed to Secure Checkout</span>
                  <span className="flex items-center gap-1.5">
                    ₹{total} <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
