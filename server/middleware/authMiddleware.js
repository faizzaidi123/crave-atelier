import jwt from 'jsonwebtoken';
import { memoryStore } from '../utils/seedData.js';
import { getDbStatus } from '../config/db.js';
import { User } from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'crave_atelier_ultra_luxury_jwt_secret_key_2026';

export const generateToken = (id, role = 'user') => {
  return jwt.sign({ id, role }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    // Allow graceful demo user fallback if requested by frontend guest mode or return 401
    if (req.headers['x-demo-user']) {
      req.user = memoryStore.users[0];
      return next();
    }
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (getDbStatus()) {
      const dbUser = await User.findById(decoded.id).select('-password');
      if (dbUser) {
        req.user = dbUser;
        return next();
      }
    }
    const memUser = memoryStore.users.find((u) => String(u._id) === String(decoded.id)) || memoryStore.users[0];
    req.user = memUser;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role (${req.user?.role || 'guest'}) is not authorized to access this resource`,
      });
    }
    next();
  };
};
