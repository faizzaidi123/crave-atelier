import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB, getDbStatus } from './config/db.js';
import { seedDatabaseIfEmpty } from './utils/seed.js';
import apiRoutes from './routes/apiRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();

// Security Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    service: 'Crave Atelier Ultra-Premium Food Delivery API',
    database: getDbStatus() ? 'MongoDB Connected' : 'In-Memory High-Speed Store Active',
    timestamp: new Date().toISOString(),
  });
});

// Mount API Routes
app.use('/api', apiRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

let initPromise = null;

export const ensureInitialized = () => {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      await seedDatabaseIfEmpty();
    })();
  }
  return initPromise;
};

export default app;
