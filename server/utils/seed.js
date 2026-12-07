import dotenv from 'dotenv';
import { connectDB, getDbStatus } from '../config/db.js';
import { Category } from '../models/Category.js';
import { Restaurant } from '../models/Restaurant.js';
import { Food } from '../models/Food.js';
import { Coupon } from '../models/Coupon.js';
import { Review } from '../models/Review.js';
import { User } from '../models/User.js';
import { Order } from '../models/Order.js';
import { Address } from '../models/Address.js';
import {
  initialCategories,
  initialRestaurants,
  initialFoods,
  initialCoupons,
  initialReviews,
  initialUsers,
  initialOrders,
  initialAddresses,
} from './seedData.js';

dotenv.config();

export const seedDatabaseIfEmpty = async () => {
  if (!getDbStatus()) return;
  try {
    const count = await Food.countDocuments();
    if (count === 0) {
      await Category.insertMany(initialCategories.map(({ _id, ...rest }) => rest));
      await Restaurant.insertMany(initialRestaurants.map(({ _id, ...rest }) => rest));
      await Food.insertMany(initialFoods.map(({ _id, ...rest }) => rest));
      await Coupon.insertMany(initialCoupons.map(({ _id, ...rest }) => rest));
      await Review.insertMany(initialReviews.map(({ _id, ...rest }) => rest));
      await User.insertMany(initialUsers.map(({ _id, ...rest }) => rest));
      await Order.insertMany(initialOrders.map(({ _id, ...rest }) => rest));
      await Address.insertMany(initialAddresses.map(({ _id, ...rest }) => rest));
      console.log('MongoDB seeded with Crave Atelier luxury datasets.');
    }
  } catch (err) {
    console.log('Auto-seed note:', err.message);
  }
};

// Direct CLI execution
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  connectDB().then(async (connected) => {
    if (connected) {
      await Category.deleteMany();
      await Restaurant.deleteMany();
      await Food.deleteMany();
      await Coupon.deleteMany();
      await Review.deleteMany();
      await User.deleteMany();
      await Order.deleteMany();
      await Address.deleteMany();
      await seedDatabaseIfEmpty();
      console.log('Database seeded successfully!');
      process.exit(0);
    } else {
      console.log('In-Memory Store already pre-seeded with all luxury datasets.');
      process.exit(0);
    }
  });
}
