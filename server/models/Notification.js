import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['order', 'promo', 'loyalty', 'system'], default: 'order' },
    isRead: { type: Boolean, default: false },
    link: { type: String, default: '/track-order' },
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
