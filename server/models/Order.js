import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    userId: { type: String, required: true, index: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    items: [
      {
        foodId: { type: String },
        name: { type: String, required: true },
        image: { type: String },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
        size: { type: String, default: 'Regular' },
        addons: [{ name: String, price: Number }],
        restaurantName: { type: String },
      },
    ],
    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    tax: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    couponCode: { type: String },
    deliveryAddress: {
      label: { type: String, default: 'Home' },
      street: { type: String, required: true },
      area: { type: String, default: 'Delhi NCR' },
      city: { type: String, default: 'New Delhi' },
      pincode: { type: String, default: '110001' },
      instructions: { type: String, default: 'Leave at security desk or ring bell once' },
    },
    paymentMethod: { type: String, enum: ['stripe', 'card', 'upi', 'cod'], default: 'stripe' },
    paymentStatus: { type: String, enum: ['Paid', 'Pending', 'Failed', 'Refunded'], default: 'Paid' },
    stripeSessionId: { type: String },
    status: {
      type: String,
      enum: ['Order Confirmed', 'Preparing Food', 'Picked Up', 'On The Way', 'Delivered', 'Cancelled'],
      default: 'Preparing Food',
    },
    estimatedArrival: { type: String, default: '24 mins' },
    deliveryPartner: {
      name: { type: String, default: 'Aarav Khanna' },
      phone: { type: String, default: '+91 98112 44910' },
      rating: { type: Number, default: 4.9 },
      vehicle: { type: String, default: 'Ather 450X Electric • DL 01 EV 8821' },
      avatar: {
        type: String,
        default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      },
    },
    foodCoinsEarned: { type: Number, default: 45 },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
