import { useEffect, useState } from 'react';
import { getMatches } from '../api.js';
import { Spinner, ErrorBox, Empty } from '../components/Status.jsx';

// Matches: a grid of everyone who liked you back
export default function Matches({ me }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function load() {
    setLoading(true);
    setError(false);
    getMatches(me._id)
      .then(setMatches)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(load, [me._id]);

  if (loading) return <Spinner text="Loading your matches..." />;
  if (error) return <ErrorBox onRetry={load} />;
  if (matches.length === 0)
    return <Empty emoji="💌" title="No matches yet" text="Go to Discover and swipe right on a few people!" />;

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold text-gray-800">
        Your matches <span className="brand-text">({matches.length})</span>
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {matches.map((person) => (
          <div key={person._id} className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md">
            <img src={person.photo} alt={person.name} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 text-white">
              <p className="font-bold">{person.name}, {person.age}</p>
              <p className="text-xs opacity-90">{person.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
