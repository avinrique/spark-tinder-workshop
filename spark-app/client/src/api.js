// All calls to our Express API live here, so the pages stay simple.
const API = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Small helper: fetch + turn the answer into JSON (+ throw if something went wrong)
async function request(path, options) {
  const res = await fetch(API + path, options);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

// Everyone (for the "Who are you?" screen)
export const getUsers = () => request('/api/users');

// People I have not swiped on yet
export const getProfiles = (userId) => request(`/api/profiles?userId=${userId}`);

// Save a swipe -> { match: true/false, matchedUser }
export const swipe = (fromId, toId, liked) =>
  request('/api/swipes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fromId, toId, liked }),
  });

// People I matched with
export const getMatches = (userId) => request(`/api/matches/${userId}`);
