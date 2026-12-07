import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    discount: { type: Number, default: 0 },
    rating: { type: Number, default: 4.9 },
    reviewCount: { type: Number, default: 128 },
    category: { type: String, required: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    restaurantName: { type: String, required: true },
    isVeg: { type: Boolean, default: true },
    isBestSeller: { type: Boolean, default: false },
    isChefRecommendation: { type: Boolean, default: false },
    chefNote: { type: String },
    chefName: { type: String },
    chefAvatar: { type: String },
    isFlashDeal: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
    prepTime: { type: String, default: '20–25 min' },
    ingredients: [{ type: String }],
    nutrition: {
      calories: { type: Number, default: 540 },
      protein: { type: String, default: '28g' },
      carbs: { type: String, default: '46g' },
      fat: { type: String, default: '22g' },
    },
    sizes: [
      {
        name: { type: String },
        priceDelta: { type: Number, default: 0 },
      },
    ],
    addons: [
      {
        name: { type: String },
        price: { type: Number, default: 49 },
      },
    ],
  },
  { timestamps: true }
);

export const Food = mongoose.model('Food', foodSchema);
