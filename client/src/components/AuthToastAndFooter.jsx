import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Mail,
  Lock,
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  Info,
  ArrowRight,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function AuthModal() {
  const { isAuthModalOpen, setAuthModalOpen, login, register, addToast } = useAppStore();
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('aarav@craveatelier.com');
  const [password, setPassword] = useState('password123');
  const [phone, setPhone] = useState('+91 98101 77290');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (mode === 'login') {
      await login(email, password);
    } else if (mode === 'register') {
      await register({ name, email, password, phone });
    } else {
      addToast(`Concierge password reset link dispatched to ${email}`, 'success');
      setMode('login');
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl overflow-hidden liquid-glass border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left Cinematic Restaurant Imagery */}
            <div className="hidden md:flex md:col-span-5 relative p-8 flex-col justify-between text-white overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
                alt="Luxury Dining"
                className="absolute inset-0 w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />

              <div className="relative z-10 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-orange flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-display font-extrabold text-lg">CRAVE.ATELIER</span>
              </div>

              <div className="relative z-10 space-y-3">
                <span className="px-3 py-1 rounded-full bg-brand-orange/25 border border-brand-orange/40 text-brand-orange text-[10px] font-extrabold uppercase tracking-widest">
                  Private Culinary Club
                </span>
                <h3 className="font-display font-extrabold text-2xl leading-tight">
                  Fine dining kitchens, delivered with white-glove precision.
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Earn 10% back in FoodCoins on every order and unlock priority thermal delivery.
                </p>
              </div>
            </div>

            {/* Right Floating Glass Form */}
            <div className="md:col-span-7 p-6 sm:p-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-extrabold text-2xl">
                    {mode === 'login' && 'Welcome Back'}
                    {mode === 'register' && 'Join Crave Atelier'}
                    {mode === 'forgot' && 'Reset Password'}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    {mode === 'login' && 'Sign in to access your saved addresses, FoodCoins & orders.'}
                    {mode === 'register' && 'Create your member profile and receive 500 bonus FoodCoins.'}
                    {mode === 'forgot' && 'Enter your email for an instant concierge reset link.'}
                  </p>
                </div>
                <button
                  onClick={() => setAuthModalOpen(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Singhania"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@craveatelier.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98101 77290"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                  </div>
                )}

                {mode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Password</label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => setMode('forgot')}
                          className="text-xs text-brand-orange font-bold hover:underline"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal-900/5 dark:bg-white/5 border border-charcoal-900/10 dark:border-white/10 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-orange to-brand-coral text-white font-display font-extrabold text-sm shadow-lg shadow-brand-orange/30 hover:opacity-95 transition-opacity"
                >
                  {loading
                    ? 'Authenticating...'
                    : mode === 'login'
                    ? 'Sign In to Atelier'
                    : mode === 'register'
                    ? 'Create Luxury Account'
                    : 'Send Reset Link'}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-charcoal-900/10 dark:border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  {mode === 'login' ? 'New to Crave Atelier?' : 'Already have a membership?'}
                </span>
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="font-bold text-brand-orange hover:underline"
                >
                  {mode === 'login' ? 'Create Account →' : 'Sign In Instead →'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ToastContainer() {
  const { toasts } = useAppStore();

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            className="pointer-events-auto p-3.5 rounded-2xl liquid-glass border border-white/20 shadow-2xl flex items-center gap-3"
          >
            {t.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
            ) : t.type === 'info' ? (
              <Info className="w-5 h-5 text-amber-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span className="text-xs font-bold leading-snug">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Footer() {
  const { addToast } = useAppStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    addToast('Subscribed to The Atelier Gastronomic Journal!', 'success');
    setEmail('');
  };

  return (
    <footer className="relative bg-charcoal-950 text-cream-50 pt-20 pb-28 lg:pb-12 overflow-hidden border-t border-white/10">
      {/* Ambient Light Glow */}
      <div className="absolute -top-40 left-1/4 w-96 h-96 bg-brand-orange/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange to-red-600 flex items-center justify-center text-white shadow-lg shadow-brand-orange/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight block leading-none">
                  CRAVE<span className="text-brand-orange">.</span>ATELIER
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-semibold block mt-0.5">
                  Culinary Delivery Platform
                </span>
              </div>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Curating Michelin-caliber kitchens, wood-fired Neapolitan pizzerias, and royal Awadhi handis with
              temperature-controlled white-glove delivery across Delhi NCR, Mumbai & Bengaluru.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#social"
                  onClick={(e) => {
                    e.preventDefault();
                    addToast('Opening Crave Atelier Social Lounge', 'info');
                  }}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-orange text-zinc-300 hover:text-white flex items-center justify-center border border-white/10 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">Experience</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link to="/menu" className="hover:text-white transition-colors">Tasting Menu</Link></li>
              <li><Link to="/restaurants" className="hover:text-white transition-colors">Partner Kitchens</Link></li>
              <li><Link to="/offers" className="hover:text-white transition-colors">Weekend Privileges</Link></li>
              <li><Link to="/track-order" className="hover:text-white transition-colors">Live Order Radar</Link></li>
              <li><Link to="/favorites" className="hover:text-white transition-colors">Curated Favorites</Link></li>
            </ul>
          </div>

          {/* Col 3: Partner Restaurants */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">Signature Kitchens</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link to="/restaurants" className="hover:text-white transition-colors">The Spice Room Atelier</Link></li>
              <li><Link to="/restaurants" className="hover:text-white transition-colors">Forno Napoli 1924</Link></li>
              <li><Link to="/restaurants" className="hover:text-white transition-colors">Kuro Wagyu & Craft</Link></li>
              <li><Link to="/restaurants" className="hover:text-white transition-colors">Nizam’s Dum Pukht</Link></li>
              <li><Link to="/restaurants" className="hover:text-white transition-colors">Celeste Patisserie & Bar</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">Private Table Invites</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Receive secret chef tasting drops and complimentary ₹250 FoodCoins vouchers every Friday.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="connoisseur@domain.com"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-brand-orange"
              />
              <button
                type="submit"
                className="px-3.5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-coral text-white text-xs font-bold flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>256-Bit Stripe Encrypted Checkout</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Crave Atelier Gastronomy Pvt. Ltd. Crafted with MERN Stack Excellence.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="text-amber-400 font-bold hover:underline">
              Admin Command Center →
            </Link>
            <span>Privacy Charter</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
