// Spark API - the "kitchen" of our app.
// The React app (client) sends requests here; we talk to MongoDB and send back JSON.
import 'dotenv/config'; // loads MONGODB_URI and PORT from .env
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import routes from './routes.js';

const app = express();
app.use(cors()); // allow the React app (another port) to call us
app.use(express.json()); // read JSON request bodies

// A tiny "is the server alive?" check
app.get('/', (req, res) => res.json({ ok: true, message: 'Spark API is running 🔥' }));

// All our endpoints live in routes.js under /api
app.use('/api', routes);

const PORT = process.env.PORT || 5001;

// 1) connect to the database, 2) then start listening for requests
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
