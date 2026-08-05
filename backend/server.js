import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import User from './models/User.js';
import Scheme from './models/Scheme.js';
import { studentSchemes, farmerSchemes } from './seedData.js';

import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import schemeRoutes from './routes/schemeRoutes.js';
import actionStepRoutes from './routes/actionStepRoutes.js';
import reminderRoutes from './routes/reminderRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'YojanaSetu API', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/action-steps', actionStepRoutes);
app.use('/api/reminders', reminderRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

// Connect Database and Auto-Seed
connectDB().then(async () => {
  try {
    const schemeCount = await Scheme.countDocuments();
    if (schemeCount === 0) {
      await Scheme.insertMany([...studentSchemes, ...farmerSchemes]);
      console.log('🌱 Pre-seeded initial schemes into MongoDB database YojanaSetu');
    }
    
    const adminExists = await User.findOne({ email: 'admin@yojanasetu.gov.in' });
    if (!adminExists) {
      await User.create({
        name: 'Platform Administrator',
        email: 'admin@yojanasetu.gov.in',
        password: 'admin123',
        role: 'admin',
      });
      console.log('👤 Pre-created admin user: admin@yojanasetu.gov.in');
    }
  } catch (err) {
    console.error('Auto-seed error:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 YojanaSetu Backend Server running on http://localhost:${PORT}`);
  });
});
