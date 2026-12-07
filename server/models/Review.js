import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    userAvatar: { type: String, required: true },
    userRole: { type: String, default: 'Verified Connoisseur' },
    foodId: { type: String, index: true },
    orderedFood: { type: String, required: true },
    restaurantId: { type: String, index: true },
    restaurantName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    images: [{ type: String }],
    likes: { type: Number, default: 18 },
    verifiedOrder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);
