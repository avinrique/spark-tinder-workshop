import { useEffect, useState } from 'react';
import { getProfiles, swipe } from '../api.js';
import SwipeCard, { ProfileCard } from '../components/SwipeCard.jsx';
import MatchPopup from '../components/MatchPopup.jsx';
import { Spinner, ErrorBox, Empty } from '../components/Status.jsx';

// Discover: a stack of cards. Swipe right = like, left = pass.
export default function Discover({ me }) {
  const [profiles, setProfiles] = useState([]); // cards from the API
  const [index, setIndex] = useState(0); // which card is on top
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [flyTo, setFlyTo] = useState(null); // set by the ✕ / ♥ buttons
  const [matchedUser, setMatchedUser] = useState(null); // shows the popup

  function load() {
    setLoading(true);
    setError(false);
    getProfiles(me._id)
      .then((data) => {
        setProfiles(data);
        setIndex(0);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(load, [me._id]);

  // Called by the card after it flew away
  async function handleSwipe(liked) {
    const person = profiles[index];
    setFlyTo(null);
    setIndex((i) => i + 1); // show the next card right away
    try {
      const result = await swipe(me._id, person._id, liked);
      if (result.match) setMatchedUser(result.matchedUser);
    } catch {
      setError(true);
    }
  }

  if (loading) return <Spinner text="Finding people near you..." />;
  if (error) return <ErrorBox onRetry={load} />;

  const current = profiles[index];
  const next = profiles[index + 1];

  return (
    <div className="flex flex-1 flex-col">
      {current ? (
        <>
          {/* The card stack */}
          <div className="relative mx-auto aspect-[3/4] w-full">
            {/* next card peeking behind */}
            {next && (
              <div className="absolute inset-0 translate-y-3 scale-95 opacity-80">
                <ProfileCard profile={next} />
              </div>
            )}
            {/* key = id, so every new card starts fresh in the middle */}
            <SwipeCard key={current._id} profile={current} onSwipe={handleSwipe} flyTo={flyTo} />
          </div>

          {/* ✕ and ♥ buttons */}
          <div className="mt-6 flex justify-center gap-8">
            <button
              onClick={() => setFlyTo('left')}
              disabled={!!flyTo}
              className="h-16 w-16 rounded-full bg-white text-3xl text-red-500 shadow-lg ring-1 ring-gray-100 transition hover:scale-110 active:scale-95"
              title="Pass"
            >
              ✕
            </button>
            <button
              onClick={() => setFlyTo('right')}
              disabled={!!flyTo}
              className="brand-bg h-16 w-16 rounded-full text-3xl text-white shadow-lg transition hover:scale-110 active:scale-95"
              title="Like"
            >
              ♥
            </button>
          </div>
        </>
      ) : (
        <Empty emoji="🥳" title="You've seen everyone 🎉" text="Check your Matches, or come back later for new people." />
      )}

      {matchedUser && <MatchPopup me={me} other={matchedUser} onClose={() => setMatchedUser(null)} />}
    </div>
  );
}
