# Spark — build a Tinder-style app with Antigravity

Workshop kit for teaching **frontend → backend API → database** by *prompting* the Google Antigravity AI agent (no code typed by students). Students build a basic Tinder-style app, "Spark", in about **30 minutes of prompting**.

## What's inside

| Folder | What it is |
|---|---|
| `deck/` | Animated, projector-ready web slide deck (38 slides). Open `deck/index.html` in a browser, no server needed. |
| `spark-app/` | The finished reference app: what students end up with after the 7 prompts. |

## The deck

- Open `deck/index.html` in Chrome, press `F` for fullscreen.
- Keys: `→` / `Space` / clicker = next step · `←` back · `N` speaker notes · `O` slide list · `T` light/dark · `P` projector mode (on by default) · `F` fullscreen.
- Flow: Intro → 0 Setup (Antigravity, prompt anatomy, the prompting loop) → 1 Frontend (P1–P3) → 2 Backend API (P4) → 3 Database (P5) → 4 Connect & polish (P6–P7) → debugging playbook, bonus prompts, sorting game, recap.
- Every prompt slide has **Copy**, **✅ Check it** and **🔧 If not, say:**. Exact prompt texts: `deck/PROMPTS.md`.
- Source: `deck/shell.html` (engine + styles) + `deck/slides/*.html`. Rebuild with `node deck/build.mjs`.

## The reference app

React + Vite + Tailwind (`client/`, port 5173) · Node + Express + Mongoose (`server/`, port **5001**, since AirPlay takes 5000 on Macs) · MongoDB Atlas (free) or local MongoDB.

```bash
cd spark-app
npm run install:all
cp server/.env.example server/.env   # set MONGODB_URI
cp client/.env.example client/.env
npm run seed
npm run dev                           # http://localhost:5173
```

See `spark-app/README.md` for the API, the 30-minute build plan and troubleshooting.

