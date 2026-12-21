# Spark API (server)

Node + Express + MongoDB (Mongoose).

```bash
cp .env.example .env     # then paste your MongoDB connection string
npm install
npm run seed             # wipe the DB and add 12 demo users
npm run dev              # starts on http://localhost:5001 (auto-restarts with nodemon)
```

Try it: `curl http://localhost:5001/api/users`
