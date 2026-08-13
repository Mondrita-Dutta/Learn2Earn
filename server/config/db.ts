import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']); // Fix for local DNS issues resolving SRV records

import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI as string);
    console.log(MongoDB Connected: );
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
