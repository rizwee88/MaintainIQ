import mongoose from 'mongoose';

const machineSchema = new mongoose.Schema({
  machineName: String,
  machineCode: String,
  brand: String,
  heads: Number,
  serialNumber: String,
  installationDate: String,
  location: String,
  status: String,
  qrCode: String,
  image: String
}, { timestamps: true });

export default mongoose.model('Machine', machineSchema);
