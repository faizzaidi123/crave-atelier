import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  Tag,
  Users,
  TrendingUp,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  DollarSign,
  Package,
  Star,
  Sparkles,
  ArrowUpRight,
  Home,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function AdminDashboardPage() {
  const { foods, restaurants, coupons, orders, fetchInitialData, addToast } = useAppStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [analytics, setAnalytics] = useState(null);

  // Add / Edit Food Form State
  const [editingFoodId, setEditingFoodId] = useState(null);
  const [foodForm, setFoodForm] = useState({
    name: '',
    price: 549,
    category: 'Burger',
    restaurantName: 'Kuro Wagyu & Craft',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    description: 'Hand-crafted luxury culinary creation prepared fresh to order.',
    isVeg: false,
    isBestSeller: true,
    discount: 15,
  });

  // Add Coupon State
  const [couponForm, setCouponForm] = useState({
    code: '',
    title: '',
    discountValue: 30,
    minOrderAmount: 399,
  });

  useEffect(() => {
    axios
      .get('/api/admin/analytics')
      .then((res) => setAnalytics(res.data))
      .catch(() => null);
  }, [orders, foods]);

  const handleSaveFood = async (e) => {
    e.preventDefault();
    try {
      if (editingFoodId) {
        await axios.put(`/api/foods/${editingFoodId}`, foodForm);
        addToast('Dish updated in catalog!', 'success');
      } else {
        await axios.post('/api/foods', foodForm);
        addToast('New gourmet dish published to catalog!', 'success');
      }
      setEditingFoodId(null);
      setFoodForm({
        name: '',
        price: 549,
        category: 'Burger',
        restaurantName: 'Kuro Wagyu & Craft',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
        description: 'Hand-crafted luxury culinary creation prepared fresh to order.',
        isVeg: false,
        isBestSeller: true,
        discount: 15,
      });
      fetchInitialData();
    } catch (err) {
      addToast(err.response?.data?.message || 'Error saving dish', 'error');
    }
  };

  const handleDeleteFood = async (id, name) => {
    try {
      await axios.delete(`/api/foods/${id}`);
      addToast(`Deleted ${name}`, 'info');
      fetchInitialData();
    } catch (err) {
      addToast('Failed to delete dish', 'error');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.patch(`/api/orders/${orderId}/status`, { status: newStatus });
      addToast(`Order status updated to "${newStatus}"`, 'success');
      fetchInitialData();
    } catch (err) {
      addToast('Failed to update status', 'error');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/coupons', couponForm);
      addToast(`Coupon ${couponForm.code.toUpperCase()} launched!`, 'success');
      setCouponForm({ code: '', title: '', discountValue: 30, minOrderAmount: 399 });
      fetchInitialData();
    } catch (err) {
      addToast('Could not create coupon', 'error');
    }
  };

  const revenueSeries = analytics?.revenueSeries || [
    { day: 'Mon', revenue: 32400, orders: 48 },
    { day: 'Tue', revenue: 38900, orders: 56 },
    { day: 'Wed', revenue: 41200, orders: 63 },
    { day: 'Thu', revenue: 46800, orders: 71 },
    { day: 'Fri', revenue: 64500, orders: 94 },
    { day: 'Sat', revenue: 78200, orders: 112 },
    { day: 'Sun', revenue: 71900, orders: 104 },
  ];

  const categoryPerf = analytics?.categoryPerformance || [
    { category: 'Indian & Royal Tandoor', share: 32, revenue: 118400, color: '#FF5722' },
    { category: 'Neapolitan Pizza', share: 26, revenue: 96200, color: '#F59E0B' },
    { category: 'Gourmet Wagyu Burgers', share: 21, revenue: 77800, color: '#10B981' },
    { category: 'Awadhi Dum Biryani', share: 13, revenue: 48100, color: '#8B5CF6' },
    { category: 'French Patisserie', share: 8, revenue: 29600, color: '#EC4899' },
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left SaaS Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <div className="p-5 rounded-3xl liquid-glass border border-white/15 space-y-5 sticky top-28">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-950 flex items-center justify-center font-extrabold">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-base">Atelier Command</h2>
                <p className="text-[11px] text-zinc-400">Executive SaaS Portal</p>
              </div>
            </div>

            <nav className="space-y-1.5">
              {[
                { id: 'dashboard', label: 'Bento Analytics', icon: TrendingUp },
                { id: 'foods', label: `Food Management (${foods.length})`, icon: UtensilsCrossed },
                { id: 'orders', label: `Live Orders (${orders.length})`, icon: ShoppingBag },
                { id: 'restaurants', label: `Kitchens (${restaurants.length})`, icon: Store },
                { id: 'coupons', label: `Promotions (${coupons.length})`, icon: Tag },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-extrabold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-brand-orange to-brand-coral text-white shadow-lg shadow-brand-orange/25'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-8">
          {/* 1. BENTO ANALYTICS DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Top 4 KPI Bento Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Today's Revenue",
                    value: `₹${(analytics?.metrics?.todayRevenue || 48920).toLocaleString()}`,
                    delta: '+18.4% vs yesterday',
                    icon: DollarSign,
                    accent: 'text-emerald-400',
                  },
                  {
                    label: 'Total Orders',
                    value: analytics?.metrics?.totalOrders || 248,
                    delta: '98.6% On-Time EV Dispatch',
                    icon: Package,
                    accent: 'text-brand-orange',
                  },
                  {
                    label: 'Active Patrons',
                    value: analytics?.metrics?.activeCustomers || 1842,
                    delta: '+124 Platinum Members',
                    icon: Users,
                    accent: 'text-amber-400',
                  },
                  {
                    label: 'Avg. Order Value',
                    value: `₹${analytics?.metrics?.avgOrderValue || 755}`,
                    delta: '6.8% Conversion Rate',
                    icon: TrendingUp,
                    accent: 'text-purple-400',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="p-5 rounded-3xl liquid-glass border border-white/15 flex flex-col justify-between space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-400">{kpi.label}</span>
                        <Icon className={`w-4 h-4 ${kpi.accent}`} />
                      </div>
                      <p className="font-display font-extrabold text-2xl sm:text-3xl">{kpi.value}</p>
                      <span className={`text-[11px] font-bold ${kpi.accent} flex items-center gap-1`}>
                        <ArrowUpRight className="w-3.5 h-3.5" /> {kpi.delta}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Revenue Chart + Category Performance Bento Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* 7-Day Revenue Bar Chart */}
                <div className="lg:col-span-7 p-6 rounded-3xl liquid-glass border border-white/15 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-extrabold text-lg">Weekly Revenue Trajectory</h3>
                      <p className="text-xs text-zinc-400">Gross Merchandise Value across Delhi NCR</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-extrabold">
                      ₹3.73L This Week
                    </span>
                  </div>

                  <div className="h-52 flex items-end justify-between gap-3 pt-6">
                    {revenueSeries.map((d) => {
                      const heightPct = Math.round((d.revenue / 80000) * 100);
                      return (
                        <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[10px] font-bold text-zinc-400">
                            ₹{Math.round(d.revenue / 1000)}k
                          </span>
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPct}%` }}
                            className="w-full max-w-[38px] rounded-t-xl bg-gradient-to-t from-brand-orange to-amber-400 shadow-lg shadow-brand-orange/25"
                          />
                          <span className="text-xs font-extrabold">{d.day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Category Performance */}
                <div className="lg:col-span-5 p-6 rounded-3xl liquid-glass border border-white/15 space-y-4">
                  <h3 className="font-display font-extrabold text-lg">Cuisine Category Share</h3>
                  <div className="space-y-3.5">
                    {categoryPerf.map((cat) => (
                      <div key={cat.category} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span>{cat.category}</span>
                          <span className="text-brand-orange">{cat.share}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${cat.share}%`, backgroundColor: cat.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Popular Dish + Top Restaurant Highlight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {foods[0] && (
                  <div className="p-5 rounded-3xl liquid-glass border border-white/15 flex items-center gap-4">
                    <img src={foods[0].image} alt={foods[0].name} className="w-20 h-20 rounded-2xl object-cover" />
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                        #1 Most Ordered Dish Today
                      </span>
                      <h4 className="font-display font-extrabold text-base mt-0.5">{foods[0].name}</h4>
                      <p className="text-xs text-zinc-400">
                        ₹{foods[0].price} • ★ {foods[0].rating} ({foods[0].restaurantName})
                      </p>
                    </div>
                  </div>
                )}
                {restaurants[0] && (
                  <div className="p-5 rounded-3xl liquid-glass border border-white/15 flex items-center gap-4">
                    <img
                      src={restaurants[0].image}
                      alt={restaurants[0].name}
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
                        Top Performing Partner Kitchen
                      </span>
                      <h4 className="font-display font-extrabold text-base mt-0.5">{restaurants[0].name}</h4>
                      <p className="text-xs text-zinc-400">
                        ★ {restaurants[0].rating} • {restaurants[0].deliveryTime}Avg Dispatch
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. FOOD MANAGEMENT TAB */}
          {activeTab === 'foods' && (
            <div className="space-y-8">
              {/* Create / Edit Dish Form */}
              <form
                onSubmit={handleSaveFood}
                className="p-6 sm:p-8 rounded-3xl liquid-glass border border-white/15 space-y-4"
              >
                <h3 className="font-display font-extrabold text-xl">
                  {editingFoodId ? 'Edit Gourmet Dish' : 'Add New Dish to Catalog'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-zinc-400 block mb-1">Dish Name</label>
                    <input
                      type="text"
                      required
                      value={foodForm.name}
                      onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                      placeholder="e.g. Truffle Burrata Ravioli"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-400 block mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={foodForm.price}
                      onChange={(e) => setFoodForm({ ...foodForm, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-400 block mb-1">Category</label>
                    <select
                      value={foodForm.category}
                      onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal-900 border border-white/10 text-xs"
                    >
                      {['Pizza', 'Burger', 'Indian', 'Biryani', 'Italian', 'Chinese', 'Healthy', 'Desserts', 'Drinks'].map(
                        (c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-zinc-400 block mb-1">High-Resolution Photography URL</label>
                    <input
                      type="url"
                      required
                      value={foodForm.image}
                      onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-400 block mb-1">Partner Kitchen</label>
                    <input
                      type="text"
                      value={foodForm.restaurantName}
                      onChange={(e) => setFoodForm({ ...foodForm, restaurantName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-4 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={foodForm.isVeg}
                        onChange={(e) => setFoodForm({ ...foodForm, isVeg: e.target.checked })}
                      />
                      <span>Pure Veg</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={foodForm.isBestSeller}
                        onChange={(e) => setFoodForm({ ...foodForm, isBestSeller: e.target.checked })}
                      />
                      <span>Mark Bestseller</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> {editingFoodId ? 'Update Dish' : 'Publish Dish'}
                  </button>
                </div>
              </form>

              {/* Dishes Table */}
              <div className="rounded-3xl liquid-glass border border-white/15 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/5 uppercase text-[10px] tracking-wider text-zinc-400">
                      <tr>
                        <th className="p-4">Dish</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Kitchen</th>
                        <th className="p-4">Price</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {foods.map((f) => (
                        <tr key={f._id} className="hover:bg-white/[0.02]">
                          <td className="p-4 flex items-center gap-3">
                            <img src={f.image} alt={f.name} className="w-11 h-11 rounded-xl object-cover" />
                            <div>
                              <p className="font-bold">{f.name}</p>
                              <span className="text-[10px] text-zinc-400">★ {f.rating}</span>
                            </div>
                          </td>
                          <td className="p-4 font-semibold">{f.category}</td>
                          <td className="p-4 text-zinc-400">{f.restaurantName}</td>
                          <td className="p-4 font-extrabold text-brand-orange">₹{f.price}</td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                setEditingFoodId(f._id);
                                setFoodForm({
                                  name: f.name,
                                  price: f.price,
                                  category: f.category,
                                  restaurantName: f.restaurantName,
                                  image: f.image,
                                  description: f.description,
                                  isVeg: f.isVeg,
                                  isBestSeller: f.isBestSeller,
                                  discount: f.discount || 15,
                                });
                              }}
                              className="p-2 rounded-lg bg-white/5 hover:bg-brand-orange hover:text-white"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteFood(f._id, f.name)}
                              className="p-2 rounded-lg bg-white/5 hover:bg-rose-600 hover:text-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. ORDER MANAGEMENT TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="font-display font-extrabold text-xl">Live Order Dispatch Queue</h3>
              {orders.map((ord) => (
                <div
                  key={ord._id}
                  className="p-6 rounded-3xl liquid-glass border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-extrabold text-base text-brand-orange">
                        #{ord.orderNumber}
                      </span>
                      <span className="text-xs font-bold">{ord.customerName}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                        {ord.paymentStatus} • ₹{ord.total}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300">
                      {ord.items?.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Address: {ord.deliveryAddress?.street}, {ord.deliveryAddress?.city}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={ord.status}
                      onChange={(e) => handleUpdateOrderStatus(ord._id, e.target.value)}
                      className="px-3.5 py-2 rounded-xl bg-charcoal-900 border border-brand-orange/40 text-xs font-bold focus:outline-none"
                    >
                      {[
                        'Order Confirmed',
                        'Preparing Food',
                        'Picked Up',
                        'On The Way',
                        'Delivered',
                        'Cancelled',
                      ].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. RESTAURANTS TAB */}
          {activeTab === 'restaurants' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {restaurants.map((r) => (
                <div key={r._id} className="p-5 rounded-3xl liquid-glass border border-white/15 flex gap-4 items-center">
                  <img src={r.image} alt={r.name} className="w-20 h-20 rounded-2xl object-cover" />
                  <div>
                    <h4 className="font-display font-extrabold text-base">{r.name}</h4>
                    <p className="text-xs text-zinc-400">{r.address}</p>
                    <p className="text-xs font-bold text-brand-orange mt-1">
                      ★ {r.rating} • {r.deliveryTime} • {r.offer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. COUPONS TAB */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateCoupon}
                className="p-6 rounded-3xl liquid-glass border border-white/15 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
              >
                <div>
                  <label className="text-xs font-bold text-zinc-400 block mb-1">Promo Code</label>
                  <input
                    type="text"
                    required
                    value={couponForm.code}
                    onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })}
                    placeholder="FESTIVAL30"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs uppercase font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 block mb-1">Offer Title</label>
                  <input
                    type="text"
                    required
                    value={couponForm.title}
                    onChange={(e) => setCouponForm({ ...couponForm, title: e.target.value })}
                    placeholder="30% OFF Festive Tasting"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 block mb-1">Discount %</label>
                  <input
                    type="number"
                    value={couponForm.discountValue}
                    onChange={(e) => setCouponForm({ ...couponForm, discountValue: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="py-2.5 px-4 rounded-xl bg-brand-orange text-white text-xs font-extrabold"
                >
                  + Create Voucher
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coupons.map((c) => (
                  <div key={c._id} className="p-5 rounded-3xl liquid-glass border border-white/15 flex justify-between items-center">
                    <div>
                      <span className="font-mono font-extrabold text-sm text-brand-orange">{c.code}</span>
                      <p className="text-xs font-bold mt-0.5">{c.title}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="pt-36 pb-28 max-w-xl mx-auto px-4 text-center space-y-6">
      <div className="w-24 h-24 rounded-3xl clay-badge bg-gradient-to-br from-brand-orange to-rose-600 text-white flex items-center justify-center mx-auto font-display font-extrabold text-3xl">
        404
      </div>
      <div className="space-y-2">
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl">
          Looks like this dish disappeared.
        </h1>
        <p className="text-sm text-zinc-400">
          Our executive chefs couldn’t find the page you were looking for. Let’s return to the main dining room.
        </p>
      </div>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange text-white font-display font-extrabold text-xs shadow-lg shadow-brand-orange/30"
      >
        <Home className="w-4 h-4" /> Return to Crave Atelier
      </Link>
    </div>
  );
}
