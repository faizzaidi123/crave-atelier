import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    label: { type: String, enum: ['Home', 'Work', 'Other', 'Atelier Lounge'], default: 'Home' },
    recipientName: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    landmark: { type: String },
    area: { type: String, required: true },
    city: { type: String, default: 'Delhi NCR' },
    pincode: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Address = mongoose.model('Address', addressSchema);
