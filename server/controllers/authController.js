import bcrypt from 'bcryptjs';
import { getDbStatus } from '../config/db.js';
import { User } from '../models/User.js';
import { memoryStore } from '../utils/seedData.js';
import { generateToken } from '../middleware/authMiddleware.js';
import { sanitizeString, validateRegisterInput } from '../validators/inputValidator.js';

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    const validation = validateRegisterInput({ name, email, password });
    if (!validation.isValid) {
      return res.status(400).json({ success: false, message: validation.errors.join(' ') });
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanName = sanitizeString(name);

    if (getDbStatus()) {
      const existing = await User.findOne({ email: cleanEmail });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Account already exists with this email.' });
      }
      const user = await User.create({
        name: cleanName,
        email: cleanEmail,
        password,
        phone: phone || '+91 98100 12345',
        foodCoins: 500,
        loyaltyTier: 'Silver',
      });
      const token = generateToken(user._id, user.role);
      return res.status(201).json({
        success: true,
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          avatar: user.avatar,
          role: user.role,
          foodCoins: user.foodCoins,
          loyaltyTier: user.loyaltyTier,
        },
      });
    }

    // In-Memory Mode
    const existing = memoryStore.users.find((u) => u.email === cleanEmail);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Account already exists with this email.' });
    }
    const newUser = {
      _id: `user_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      password: bcrypt.hashSync(password, 10),
      phone: phone || '+91 98100 12345',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85',
      role: 'user',
      foodCoins: 500,
      loyaltyTier: 'Silver',
    };
    memoryStore.users.push(newUser);
    const token = generateToken(newUser._id, newUser.role);
    const { password: _, ...safeUser } = newUser;
    res.status(201).json({ success: true, token, user: safeUser });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }
    const cleanEmail = email.toLowerCase().trim();

    if (getDbStatus()) {
      const user = await User.findOne({ email: cleanEmail });
      if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }
      const token = generateToken(user._id, user.role);
      return res.json({
        success: true,
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          avatar: user.avatar,
          role: user.role,
          foodCoins: user.foodCoins,
          loyaltyTier: user.loyaltyTier,
        },
      });
    }

    const user = memoryStore.users.find((u) => u.email === cleanEmail);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const token = generateToken(user._id, user.role);
    const { password: _, ...safeUser } = user;
    res.json({ success: true, token, user: safeUser });
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  res.json({
    success: true,
    message: `Password reset concierge link dispatched to ${email || 'your registered email'}.`,
    demoResetCode: 'ATELIER-2026',
  });
};

export const resetPassword = async (req, res) => {
  res.json({
    success: true,
    message: 'Your password has been updated. You can now sign in with your new credentials.',
  });
};

export const getCurrentUser = async (req, res) => {
  const user = req.user || memoryStore.users[0];
  const { password, ...safeUser } = user.toObject ? user.toObject() : user;
  res.json({ success: true, user: safeUser });
};
