# 🔥 Spark — a basic Tinder-style app

The reference ("answer key") app for the **Spark workshop**: students rebuild it in about
**30 minutes** with the **Google Antigravity** AI agent using 7 prompts
(texts in `../deck/PROMPTS.md`).

Pick who you are → swipe cards left/right → if you both liked each other, **It's a Match!** 🎉

## Stack

| Layer     | Tech                                         | Folder    | Port |
|-----------|----------------------------------------------|-----------|------|
| Frontend  | React + Vite + Tailwind CSS + React Router   | `/client` | 5173 |
| Backend   | Node.js + Express (+ CORS, dotenv, nodemon)  | `/server` | 5001 |
| Database  | MongoDB (Atlas free tier, or local) + Mongoose | —       | 27017 |

## Folder map

```
spark-app/
├── package.json            ← npm run dev / install:all / seed (runs both apps)
├── client/                 ← FRONTEND (what you see)
│   ├── .env.example        ← VITE_API_URL=http://localhost:5001
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx        ← starts React + the router
│       ├── App.jsx         ← navbar, routes, "who am I" (localStorage)
│       ├── api.js          ← getUsers / getProfiles / swipe / getMatches
│       ├── index.css       ← Tailwind + brand gradient + animations
│       ├── pages/
│       │   ├── WhoAreYou.jsx   ← pick a user
│       │   ├── Discover.jsx    ← the swipe deck
│       │   └── Matches.jsx     ← grid of matches
│       └── components/
│           ├── SwipeCard.jsx   ← drag, tilt, LIKE/NOPE stamps, fly-off
│           ├── MatchPopup.jsx  ← "It's a Match!" + confetti
│           └── Status.jsx      ← spinner, error box, empty state
└── server/                 ← BACKEND (the kitchen)
    ├── .env.example        ← MONGODB_URI, PORT
    ├── index.js            ← Express app + connect to MongoDB
    ├── routes.js           ← the 4 API endpoints
    ├── seed.js             ← npm run seed: 12 demo users
    └── models/
        ├── User.js         ← { name, age, city, bio, photo, interests }
        ├── Swipe.js        ← { from, to, liked, createdAt }
        └── Match.js        ← { users: [a, b], createdAt }
```

## How to run

You need **Node.js 18+** and a MongoDB database.

**1. Get a database** (pick one)
- **MongoDB Atlas (free, recommended for the workshop):** create an M0 cluster → *Database Access*: add a user + password →
  *Network Access*: add `0.0.0.0/0` (allow from anywhere) → *Connect → Drivers*: copy the `mongodb+srv://…` string.
- **Local:** install MongoDB Community and run `mongod`. Use `mongodb://127.0.0.1:27017/spark`.

**2. Set up the env files**
```bash
cp server/.env.example server/.env    # paste your MONGODB_URI (add /spark before the ?)
cp client/.env.example client/.env    # VITE_API_URL=http://localhost:5001
```

**3. Install, seed, run**
```bash
npm run install:all   # installs root + server + client
npm run seed          # 12 users; Priya, Ananya, Meera and Isha already like Aarav (user #1)
npm run dev           # starts the API (5001) and the React app (5173) together
```
Open **http://localhost:5173**, pick **Aarav**, swipe right on **Priya** → It's a Match! 🎉

## API

| Method | URL                         | Body                          | Returns |
|--------|-----------------------------|-------------------------------|---------|
| GET    | `/api/users`                | —                             | all users (for "Who are you?") |
| GET    | `/api/profiles?userId=ID`   | —                             | users that ID has **not** swiped yet (not ID itself) |
| POST   | `/api/swipes`               | `{ fromId, toId, liked }`     | `{ match: false }` or `{ match: true, matchedUser }` |
| GET    | `/api/matches/:userId`      | —                             | the users this user matched with |

A **match** = both people liked each other. Swiping twice on the same person updates the swipe (no duplicates),
and a match is only created once.

```bash
curl http://localhost:5001/api/users
curl "http://localhost:5001/api/profiles?userId=<AARAV_ID>"
curl -X POST http://localhost:5001/api/swipes -H "Content-Type: application/json" \
     -d '{"fromId":"<AARAV_ID>","toId":"<PRIYA_ID>","liked":true}'
curl http://localhost:5001/api/matches/<AARAV_ID>
```

## ⏱️ 30-minute Antigravity build plan

One prompt at a time. Read the plan/artifacts the agent shows you, click **Accept**, check the browser, then move on.

| # | Prompt | Mode | Minutes | Done when… |
|---|--------|------|---------|------------|
| P1 | Scaffold the frontend (React + Vite + Tailwind, 8 fake profiles) | Planning | 5 | A card + ✕/♥ buttons show at localhost:5173 |
| P2 | Make it swipe (drag, tilt, LIKE/NOPE, 120px, fly-off) | Planning | 5 | You can drag a card off screen |
| P3 | Router + Matches page + fake "even id" match popup | Fast | 4 | It's a Match! pops up, /matches shows a grid |
| P4 | Express API in /server (in memory) | Planning | 4 | `curl localhost:5001/api/profiles?userId=u1` works |
| P5 | MongoDB + Mongoose + `npm run seed` | Planning | 5 | Data is still there after restarting the server |
| P6 | Connect frontend ↔ backend (`src/api.js`) | Planning | 4 | A real swipe creates a real match |
| P7 | Polish: "Who are you?", confetti, phone layout, gradient | Fast | 3 | It looks like a real app on a phone screen |
|   | **Total** | | **30** | |

**Tips:** keep the Atlas connection string ready before P5 · if the agent goes off track, press stop and re-prompt
with the exact error · commit (or duplicate the folder) after each prompt so you can roll back.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| **CORS error** in the browser console | The server needs `app.use(cors())` *before* the routes. Restart it. Check `VITE_API_URL` has no trailing `/`. |
| **`bad auth : authentication failed`** | Wrong Atlas username/password in `MONGODB_URI`. Special characters in the password (`@ # /`) must be URL-encoded, or pick a simple password. |
| **Server hangs / `MongoServerSelectionError` / timeout** | Atlas → *Network Access* → add your IP or `0.0.0.0/0`. College Wi-Fi may block port 27017: try a phone hotspot. |
| **`EADDRINUSE: address already in use :::5001`** | Something already uses the port. Stop the old server (Ctrl+C, or `npx kill-port 5001`). We use **5001, not 5000**, because on a Mac the AirPlay Receiver already takes port 5000. |
| **Blank white page** | Open DevTools (F12) → Console and paste the red error to the agent. Common causes: a typo in an import path, or `client/.env` changed without restarting Vite. |
| **"Can't reach the server"** in the app | The API isn't running, or `VITE_API_URL` points at the wrong port. Restart Vite after editing `client/.env`. |
| **Photos don't load** | Photos come from `randomuser.me`. If your network blocks it, use a phone hotspot, or change the URLs in `server/seed.js` and run `npm run seed` again. |
| **Wrong/empty cards after re-seeding** | Seeding makes new ids. Click your avatar (top right) to switch user and pick again. |
