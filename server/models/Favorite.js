import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    foodIds: [{ type: String }],
    restaurantIds: [{ type: String }],
  },
  { timestamps: true }
);

export const Favorite = mongoose.model('Favorite', favoriteSchema);
