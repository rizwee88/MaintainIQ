import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: String,
  description: String,
  priority: String,
  machine: String,
  image: String,
  video: String,
  status: { type: String, default: 'Reported' }
}, { timestamps: true });

export default mongoose.model('Issue', issueSchema);
