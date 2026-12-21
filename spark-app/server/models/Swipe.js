import mongoose from 'mongoose';

// One swipe: "from" looked at "to" and liked them (true) or passed (false)
const swipeSchema = new mongoose.Schema({
  from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  liked: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now },
});

// A person can swipe on someone only once (no duplicates)
swipeSchema.index({ from: 1, to: 1 }, { unique: true });

export default mongoose.model('Swipe', swipeSchema);
