import { useEffect, useRef, useState } from 'react';

const THRESHOLD = 120; // drag further than this (px) to swipe

// One profile card you can drag left (nope) or right (like).
// flyTo = 'left' | 'right' lets the ✕ / ♥ buttons throw the card away too.
export default function SwipeCard({ profile, onSwipe, flyTo }) {
  const [pos, setPos] = useState({ x: 0, y: 0 }); // how far the card is dragged
  const [dragging, setDragging] = useState(false);
  const [gone, setGone] = useState(null); // which way it flew off
  const start = useRef(null); // where the pointer went down

  // Throw the card off screen, then tell the parent after the animation
  function flyAway(dir) {
    if (gone) return;
    setGone(dir);
    setTimeout(() => onSwipe(dir === 'right'), 300);
  }

  // The buttons under the card set flyTo
  useEffect(() => {
    if (flyTo) flyAway(flyTo);
  }, [flyTo]); // eslint-disable-line react-hooks/exhaustive-deps

  function onPointerDown(e) {
    if (gone) return;
    e.currentTarget.setPointerCapture(e.pointerId); // keep getting moves even outside the card
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  }

  function onPointerMove(e) {
    if (!start.current) return;
    setPos({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  }

  function onPointerUp() {
    if (!start.current) return;
    start.current = null;
    setDragging(false);
    if (Math.abs(pos.x) > THRESHOLD) flyAway(pos.x > 0 ? 'right' : 'left');
    else setPos({ x: 0, y: 0 }); // not far enough -> snap back
  }

  // Where to draw the card
  const x = gone ? (gone === 'right' ? 600 : -600) : pos.x;
  const y = gone ? pos.y + 60 : pos.y;
  const rotate = x / 15; // tilt a little while dragging
  const likeOpacity = Math.min(Math.max(x / THRESHOLD, 0), 1);
  const nopeOpacity = Math.min(Math.max(-x / THRESHOLD, 0), 1);

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="absolute inset-0 cursor-grab touch-none select-none active:cursor-grabbing"
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`,
        transition: dragging ? 'none' : 'transform 0.3s ease-out',
      }}
    >
      <ProfileCard profile={profile} />

      {/* LIKE / NOPE stamps fade in as you drag */}
      <div style={{ opacity: likeOpacity }} className="absolute top-8 left-6 -rotate-12 rounded-lg border-4 border-green-400 px-3 py-1 text-4xl font-black text-green-400">
        LIKE
      </div>
      <div style={{ opacity: nopeOpacity }} className="absolute top-8 right-6 rotate-12 rounded-lg border-4 border-red-500 px-3 py-1 text-4xl font-black text-red-500">
        NOPE
      </div>
    </div>
  );
}

// The card itself: big photo + name, age, city, bio and interest tags
export function ProfileCard({ profile }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-gray-200 shadow-xl">
      <img src={profile.photo} alt={profile.name} draggable={false} className="h-full w-full object-cover" />
      {/* dark fade at the bottom so the white text is readable */}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-5 pt-20 text-white">
        <h2 className="text-3xl font-bold">
          {profile.name}, <span className="font-normal">{profile.age}</span>
        </h2>
        <p className="text-sm opacity-90">📍 {profile.city}</p>
        <p className="mt-1 text-sm">{profile.bio}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile.interests.map((tag) => (
            <span key={tag} className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
