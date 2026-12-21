import express from 'express';
import mongoose from 'mongoose';
import User from './models/User.js';
import Swipe from './models/Swipe.js';
import Match from './models/Match.js';

const router = express.Router();
const isId = (id) => mongoose.isValidObjectId(id);

// GET /api/users -> everyone (used by the "Who are you?" screen)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ _id: 1 }); // in the order they were added
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/profiles?userId=... -> people this user has NOT swiped on yet (and not themself)
router.get('/profiles', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!isId(userId)) return res.status(400).json({ error: 'Please send a valid userId' });

    const swipes = await Swipe.find({ from: userId }); // everyone I already swiped on
    const seenIds = swipes.map((s) => s.to);

    const profiles = await User.find({ _id: { $nin: [...seenIds, userId] } }).sort({ _id: 1 });
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/swipes  body: { fromId, toId, liked } -> { match: true/false, matchedUser? }
router.post('/swipes', async (req, res) => {
  try {
    const { fromId, toId, liked } = req.body;
    if (!isId(fromId) || !isId(toId)) return res.status(400).json({ error: 'fromId and toId are required' });

    // Save the swipe. "upsert" = update it if it exists, otherwise create it (so no duplicates)
    await Swipe.findOneAndUpdate(
      { from: fromId, to: toId },
      { liked: Boolean(liked) },
      { upsert: true }
    );

    // A pass can never be a match
    if (!liked) return res.json({ match: false });

    // Did the other person already like me?
    const likedMeBack = await Swipe.findOne({ from: toId, to: fromId, liked: true });
    if (!likedMeBack) return res.json({ match: false });

    // It's a match! Create it only once.
    const existing = await Match.findOne({ users: { $all: [fromId, toId] } });
    if (!existing) await Match.create({ users: [fromId, toId] });

    const matchedUser = await User.findById(toId);
    res.json({ match: true, matchedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/matches/:userId -> the people this user matched with
router.get('/matches/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    if (!isId(userId)) return res.status(400).json({ error: 'Please send a valid userId' });

    // populate() swaps the ids in "users" for the full user documents
    const matches = await Match.find({ users: userId }).sort({ createdAt: -1 }).populate('users');

    // each match has 2 users - keep the one who is NOT me
    const people = matches.map((m) => m.users.find((u) => u._id.toString() !== userId));
    res.json(people.filter(Boolean));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
