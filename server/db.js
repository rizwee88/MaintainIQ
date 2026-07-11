import mongoose from 'mongoose';

export async function connectDb() {
  if (mongoose.connection.readyState >= 1) return mongoose.connection;
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supreme-industries';
  await mongoose.connect(uri);
  return mongoose.connection;
}
