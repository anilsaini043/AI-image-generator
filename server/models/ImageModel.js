import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  prompt: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true // Base64 or URL
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Image', imageSchema);