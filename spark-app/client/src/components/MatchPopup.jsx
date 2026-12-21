import { useEffect } from 'react';
import confetti from 'canvas-confetti';

// Full-screen "It's a Match!" popup with both photos and confetti
export default function MatchPopup({ me, other, onClose }) {
  // Fire confetti once when the popup opens
  useEffect(() => {
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ['#ec4899', '#fb923c', '#facc15'] });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
      <div className="bounce-in w-full max-w-[360px] rounded-3xl bg-white p-6 text-center shadow-2xl">
        <h2 className="brand-text text-4xl font-black italic">It's a Match!</h2>
        <p className="mt-1 text-gray-500">You and {other.name} like each other 💕</p>

        <div className="my-6 flex justify-center">
          <img src={me.photo} alt={me.name} className="h-28 w-28 -rotate-6 rounded-full border-4 border-white object-cover shadow-lg" />
          <img src={other.photo} alt={other.name} className="-ml-6 h-28 w-28 rotate-6 rounded-full border-4 border-white object-cover shadow-lg" />
        </div>

        <button onClick={onClose} className="brand-bg w-full rounded-full py-3 font-bold text-white shadow-lg transition hover:scale-105">
          Keep swiping
        </button>
      </div>
    </div>
  );
}
