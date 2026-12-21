import { useEffect, useState } from 'react';
import { getUsers } from '../api.js';
import { Spinner, ErrorBox } from '../components/Status.jsx';

// "Who are you?" - pick a user to log in as (no passwords yet!)
export default function WhoAreYou({ onPick }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function load() {
    setLoading(true);
    setError(false);
    getUsers()
      .then(setUsers)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  if (loading) return <Spinner text="Finding people..." />;
  if (error) return <ErrorBox onRetry={load} />;

  return (
    <div>
      <h2 className="text-center text-2xl font-bold text-gray-800">Who are you?</h2>
      <p className="mb-5 text-center text-sm text-gray-500">Pick a person to use Spark as</p>

      <div className="grid grid-cols-3 gap-3">
        {users.map((user) => (
          <button
            key={user._id}
            onClick={() => onPick(user)}
            className="flex flex-col items-center gap-1 rounded-2xl p-2 transition hover:scale-105 hover:bg-pink-50"
          >
            <img src={user.photo} alt={user.name} className="h-20 w-20 rounded-full object-cover ring-2 ring-pink-300" />
            <span className="text-sm font-semibold text-gray-700">{user.name}</span>
            <span className="text-xs text-gray-400">{user.city}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
