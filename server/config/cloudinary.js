import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'demo',
  api_key: process.env.CLOUDINARY_API_KEY || 'demo_key',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'demo_secret',
});

export const uploadImageToCloudinary = async (imageUrlOrBase64, folder = 'crave-atelier') => {
  if (!imageUrlOrBase64) return null;
  // If already a valid HTTP URL (e.g. high-res culinary photography), return directly if demo credentials are active
  if (
    imageUrlOrBase64.startsWith('http') &&
    (process.env.CLOUDINARY_API_KEY === '1234567890' || !process.env.CLOUDINARY_API_KEY)
  ) {
    return {
      url: imageUrlOrBase64,
      public_id: `${folder}/external_${Date.now()}`,
    };
  }
  try {
    const result = await cloudinary.uploader.upload(imageUrlOrBase64, {
      folder,
      transformation: [{ width: 1200, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
    });
    return {
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (err) {
    return {
      url: imageUrlOrBase64,
      public_id: `${folder}/fallback_${Date.now()}`,
    };
  }
};

export default cloudinary;
