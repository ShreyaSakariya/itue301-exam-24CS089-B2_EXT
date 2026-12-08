require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');

const sampleHubs = [
  {
    name: 'Anand Main Hub',
    city: 'Anand',
    pincode: '388001',
    isOperational: true,
  },
  {
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Vadodara Express Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: true,
  },
  {
    name: 'Surat Backup Hub',
    city: 'Surat',
    pincode: '395003',
    isOperational: false, // Non-operational hub for testing validation
  },
];

const seedHubs = async () => {
  try {
    await connectDB();
    await Hub.deleteMany({});
    const inserted = await Hub.insertMany(sampleHubs);
    console.log(`Seeded ${inserted.length} hubs successfully.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seedHubs();
