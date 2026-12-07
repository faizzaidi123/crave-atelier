import express from 'express';
import {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getCurrentUser,
} from '../controllers/authController.js';
import {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  getCategories,
  createCategory,
  getRestaurants,
  createRestaurant,
  globalSearch,
} from '../controllers/catalogController.js';
import {
  createStripeSession,
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getCoupons,
  validateCoupon,
  createCoupon,
  getReviews,
  createReview,
  getUserData,
  addAddress,
  getAdminAnalytics,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Auth routes (/api/auth)
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.post('/auth/forgot-password', forgotPassword);
router.post('/auth/reset-password', resetPassword);
router.get('/auth/me', protect, getCurrentUser);

// Users & Profile routes (/api/users)
router.get('/users/profile-data', getUserData);
router.post('/users/addresses', addAddress);

// Foods routes (/api/foods)
router.get('/foods', getFoods);
router.get('/foods/:id', getFoodById);
router.post('/foods', createFood);
router.put('/foods/:id', updateFood);
router.delete('/foods/:id', deleteFood);

// Categories routes (/api/categories)
router.get('/categories', getCategories);
router.post('/categories', createCategory);

// Restaurants routes (/api/restaurants)
router.get('/restaurants', getRestaurants);
router.post('/restaurants', createRestaurant);

// Search route
router.get('/search', globalSearch);

// Cart synchronization route (/api/cart)
router.post('/cart/sync', (req, res) => {
  res.json({ success: true, items: req.body.items || [] });
});

// Orders routes (/api/orders)
router.get('/orders', getOrders);
router.get('/orders/:id', getOrderById);
router.post('/orders', createOrder);
router.patch('/orders/:id/status', updateOrderStatus);

// Stripe Payment routes (/api/payments)
router.post('/payments/create-checkout-session', createStripeSession);

// Coupons & Offers routes (/api/coupons)
router.get('/coupons', getCoupons);
router.post('/coupons/validate', validateCoupon);
router.post('/coupons', createCoupon);

// Reviews routes (/api/reviews)
router.get('/reviews', getReviews);
router.post('/reviews', createReview);

// Favorites routes (/api/favorites)
router.post('/favorites/toggle', (req, res) => {
  res.json({ success: true, ...req.body });
});

// Admin Analytics & Management routes (/api/admin)
router.get('/admin/analytics', getAdminAnalytics);

export default router;
