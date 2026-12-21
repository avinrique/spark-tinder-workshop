# The 7 workshop prompts (use these exact texts on the prompt slides)

## P1 · Scaffold the frontend — Planning mode
You are helping me build "Spark", a simple Tinder-style dating app, for a beginner workshop.

Create the FRONTEND only, in a folder called /client:
- React + Vite + Tailwind CSS. JavaScript, not TypeScript.
- A top navbar with the logo "spark" and two links: Discover and Matches.
- The Discover page shows ONE profile card at a time, centred, phone-sized.
- Each card: a big photo, name, age, city, a one-line bio and 3 interest tags.
- Use 8 fake profiles from src/data/profiles.js (Indian names, photos from https://randomuser.me/api/portraits).
- Under the card: two round buttons, ✕ (pass) and ♥ (like), that move to the next card.

Keep the code simple and well commented — my students are beginners.
When done, run the dev server and open it in the browser to check it works.

## P2 · Make it swipe — Planning mode
Make the profile card on the Discover page swipeable:
- Drag the card with mouse or finger. It follows the pointer and tilts a little.
- Show a green "LIKE" stamp when dragging right and a red "NOPE" stamp when dragging left.
- Let go past 120px → the card flies off screen and the next card appears. Otherwise it snaps back.
- The ✕ and ♥ buttons trigger the same fly-off animation.
- Show the next card peeking behind the top one.
- Keep a list of liked profiles in React state.
Use plain pointer events (no new libraries). Test the swipe in the browser and show me a screenshot.

## P3 · Matches page — Fast mode
Add React Router with two pages: / (Discover) and /matches.
- For now, pretend a profile likes you back if its id is even.
- When you like someone who likes you back, show an "It's a Match!" popup with both photos and a "Keep swiping" button.
- The Matches page shows a grid of matched profiles (photo + name).
- When there are no cards left, show a friendly empty state: "You've seen everyone 🎉".
Keep all data in React state for now — the backend comes next.

## P4 · Backend API — Planning mode
Now create the BACKEND in a new folder /server, next to /client.
- Node.js + Express, JavaScript, port 5001 (5000 is taken by AirPlay on Macs). Enable CORS and JSON body parsing.
- Move the 8 fake profiles here (in memory for now). Give each a "likes" list so a few of them already like user "u1" (me).
- Endpoints:
  GET  /api/profiles?userId=u1 → profiles u1 has NOT swiped yet
  POST /api/swipes  body { fromId, toId, liked } → saves the swipe, returns { match: true/false }
  GET  /api/matches/:userId → profiles that matched with this user
- A match = both people liked each other.
- Add an npm script "dev" using nodemon and a short README on how to run it.
Start the server and test every endpoint with curl. Show me the responses.

## P5 · Add the database — Planning mode
Replace the in-memory data in /server with MongoDB using Mongoose.
- Read the connection string from server/.env (MONGODB_URI). Add .env to .gitignore and create .env.example.
- Models: User { name, age, city, bio, photo, interests }, Swipe { from, to, liked, createdAt }, Match { users: [userId, userId], createdAt }.
- On POST /api/swipes: save the Swipe; if the other person already liked me, create a Match and return { match: true, matchedUser }.
- Write a seed script (npm run seed) that clears the DB and inserts 12 users, with a few of them already liking user #1.
- Keep the same endpoints so the frontend does not need to change.
Run the seed, restart the server and prove with curl that the data survives a restart.

## P6 · Connect frontend ↔ backend — Planning mode
Connect the React frontend in /client to the Express API in /server.
- Put the API URL in client/.env as VITE_API_URL=http://localhost:5001.
- Create src/api.js with small functions: getProfiles(userId), swipe(fromId, toId, liked), getMatches(userId).
- Discover loads cards from GET /api/profiles. Every swipe calls POST /api/swipes.
- If the response says match: true, show the "It's a Match!" popup with the real matched user.
- The Matches page loads from GET /api/matches/:userId.
- Show a loading spinner, and a friendly error message if the server is down.
- Remove the fake "even id likes you back" logic.
Run both servers, open the app in the browser, swipe right on someone who already likes me, and record a short demo.

## P7 · Polish — Fast mode
Polish Spark so it feels like a real app:
- A simple "Who are you?" screen to pick a user (no passwords yet). Remember the choice in localStorage.
- Confetti and a gentle bounce on the "It's a Match!" popup.
- Smooth page transitions and nicer empty and loading states.
- Make it look great on a phone screen (max width 420px, centred on desktop).
- Use a pink → orange gradient as the brand colour.
Don't change the API. Check every page in the browser at phone size and fix anything that looks broken.
