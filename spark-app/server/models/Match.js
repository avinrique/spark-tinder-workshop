import mongoose from 'mongoose';

// A match = two users who liked each other
const matchSchema = new mongoose.Schema({
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // always 2 ids
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Match', matchSchema);
