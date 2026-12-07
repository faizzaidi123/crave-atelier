import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    discountType: { type: String, enum: ['PERCENTAGE', 'FLAT', 'FREEDELIVERY'], default: 'PERCENTAGE' },
    discountValue: { type: Number, required: true },
    maxDiscount: { type: Number, default: 250 },
    minOrderAmount: { type: Number, default: 299 },
    accentGradient: { type: String, default: 'from-orange-500 via-red-500 to-rose-600' },
    badgeText: { type: String, default: 'LIMITED OFFER' },
    isActive: { type: Boolean, default: true },
    expiryDate: { type: Date, default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) },
  },
  { timestamps: true }
);

export const Coupon = mongoose.model('Coupon', couponSchema);
