import mongoose from 'mongoose';

// A person you can swipe on
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  city: String,
  bio: String,
  photo: String, // image URL
  interests: [String], // e.g. ["Chai", "Cricket", "Travel"]
});

export default mongoose.model('User', userSchema);
