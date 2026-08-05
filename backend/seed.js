import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Scheme from './models/Scheme.js';
import { studentSchemes, farmerSchemes } from './seedData.js';

dotenv.config();

const seedDB = async () => {
  try {
    await connectDB();

    // 1. Seed Schemes if empty
    const schemeCount = await Scheme.countDocuments();
    if (schemeCount === 0) {
      const allSchemes = [...studentSchemes, ...farmerSchemes];
      await Scheme.insertMany(allSchemes);
      console.log(`✅ Pre-seeded ${allSchemes.length} default schemes into MongoDB database 'YojanaSetu'.`);
    } else {
      console.log(`ℹ️ Schemes collection already contains ${schemeCount} records.`);
    }

    // 2. Seed Default Admin if none exists
    const adminExists = await User.findOne({ email: 'admin@yojanasetu.gov.in' });
    if (!adminExists) {
      await User.create({
        name: 'Platform Administrator',
        email: 'admin@yojanasetu.gov.in',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Created default admin account: admin@yojanasetu.gov.in / password: admin123');
    } else {
      console.log('ℹ️ Admin user already exists.');
    }

    console.log('🌱 Seed completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error.message);
    process.exit(1);
  }
};

seedDB();
