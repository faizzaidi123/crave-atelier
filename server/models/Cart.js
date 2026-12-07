import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    items: [
      {
        foodId: { type: String, required: true },
        name: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1, default: 1 },
        size: { type: String, default: 'Regular' },
        addons: [{ name: String, price: Number }],
        restaurantName: { type: String },
        isVeg: { type: Boolean, default: true },
      },
    ],
    couponCode: { type: String, default: null },
  },
  { timestamps: true }
);

export const Cart = mongoose.model('Cart', cartSchema);
