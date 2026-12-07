import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    image: { type: String, required: true },
    coverImage: { type: String },
    rating: { type: Number, default: 4.8, min: 1, max: 5 },
    reviewCount: { type: Number, default: 320 },
    deliveryTime: { type: String, default: '25–30 min' },
    cuisine: [{ type: String }],
    distance: { type: String, default: '2.4 km' },
    deliveryFee: { type: Number, default: 0 },
    offer: { type: String, default: '20% OFF up to ₹150' },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: true },
    address: { type: String, default: 'Connaught Place, New Delhi' },
    priceRange: { type: String, default: '₹₹₹' },
    chefName: { type: String, default: 'Chef Vikramaditya Sen' },
    chefAvatar: { type: String },
  },
  { timestamps: true }
);

export const Restaurant = mongoose.model('Restaurant', restaurantSchema);
