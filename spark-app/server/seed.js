// npm run seed -> wipes the database and adds 12 demo users.
// A few of them already LIKE user #1, so you get a match quickly in the demo.
import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Swipe from './models/Swipe.js';
import Match from './models/Match.js';

const photo = (g, n) => `https://randomuser.me/api/portraits/${g}/${n}.jpg`; // g = 'men' | 'women'

const people = [
  { name: 'Aarav', age: 23, city: 'Mumbai', bio: 'Vada pav critic. Marine Drive at 2am.', photo: photo('men', 12), interests: ['Cricket', 'Street food', 'Guitar'] },
  { name: 'Priya', age: 22, city: 'Bengaluru', bio: 'Filter coffee > everything. Weekend trekker.', photo: photo('women', 47), interests: ['Trekking', 'Coffee', 'Startups'] },
  { name: 'Ananya', age: 24, city: 'Delhi', bio: 'Will judge you by your chaat order.', photo: photo('women', 45), interests: ['Chaat', 'Books', 'Photography'] },
  { name: 'Kabir', age: 25, city: 'Pune', bio: 'Building side projects at midnight.', photo: photo('men', 33), interests: ['Coding', 'Gym', 'Anime'] },
  { name: 'Meera', age: 23, city: 'Hyderabad', bio: 'Biryani is a personality trait.', photo: photo('women', 44), interests: ['Biryani', 'Dance', 'Movies'] },
  { name: 'Rohan', age: 26, city: 'Chennai', bio: 'Beach runs and filter kaapi.', photo: photo('men', 15), interests: ['Running', 'Music', 'Beaches'] },
  { name: 'Isha', age: 22, city: 'Jaipur', bio: 'Pink City, pink chai, pink everything.', photo: photo('women', 49), interests: ['Art', 'Chai', 'Travel'] },
  { name: 'Vihaan', age: 24, city: 'Kolkata', bio: 'Football on Sundays, mishti every day.', photo: photo('men', 53), interests: ['Football', 'Sweets', 'Quizzing'] },
  { name: 'Diya', age: 21, city: 'Ahmedabad', bio: 'Garba champion. Ask me about Navratri.', photo: photo('women', 32), interests: ['Garba', 'Food', 'Design'] },
  { name: 'Arjun', age: 27, city: 'Chandigarh', bio: 'Road trips to the hills, anytime.', photo: photo('men', 68), interests: ['Road trips', 'Bikes', 'Dogs'] },
  { name: 'Sara', age: 23, city: 'Kochi', bio: 'Backwaters, books and banana chips.', photo: photo('women', 20), interests: ['Reading', 'Boating', 'Yoga'] },
  { name: 'Aditya', age: 25, city: 'Lucknow', bio: 'Kebabs, shayari and good manners.', photo: photo('men', 60), interests: ['Poetry', 'Kebabs', 'Chess'] },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ Connected to MongoDB');

  // 1) start fresh
  await Promise.all([User.deleteMany({}), Swipe.deleteMany({}), Match.deleteMany({})]);

  // 2) add the 12 users (insertMany keeps the order, so users[0] is "user #1")
  const users = await User.insertMany(people);
  const me = users[0];

  // 3) these people already liked user #1 -> swipe right on them for an instant match
  const fans = [users[1], users[2], users[4], users[6]]; // Priya, Ananya, Meera, Isha
  await Swipe.insertMany(fans.map((fan) => ({ from: fan._id, to: me._id, liked: true })));

  console.log(`🌱 Added ${users.length} users. ${fans.map((f) => f.name).join(', ')} already like ${me.name} (user #1).`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
