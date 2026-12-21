import { useState } from 'react';
import { NavLink, Routes, Route, useLocation } from 'react-router-dom';
import WhoAreYou from './pages/WhoAreYou.jsx';
import Discover from './pages/Discover.jsx';
import Matches from './pages/Matches.jsx';

export default function App() {
  // Who is using the app? Saved in localStorage so a refresh remembers it.
  const [me, setMe] = useState(() => JSON.parse(localStorage.getItem('spark-user') || 'null'));
  const location = useLocation();

  function pickUser(user) {
    localStorage.setItem('spark-user', JSON.stringify(user));
    setMe(user);
  }

  function logout() {
    localStorage.removeItem('spark-user');
    setMe(null);
  }

  // Style for the Discover / Matches links (active one gets the gradient)
  const linkClass = ({ isActive }) =>
    `px-4 py-1.5 rounded-full text-sm font-semibold transition ${
      isActive ? 'brand-bg text-white shadow' : 'text-gray-500 hover:text-gray-800'
    }`;

  return (
    // Phone-sized column, centred on a desktop screen
    <div className="min-h-screen bg-linear-to-br from-pink-50 to-orange-50">
      <div className="mx-auto flex min-h-screen max-w-[420px] flex-col bg-white shadow-xl">
        {/* Top navbar */}
        <header className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <h1 className="brand-text text-3xl font-extrabold tracking-tight">spark</h1>
          {me && (
            <nav className="flex items-center gap-1">
              <NavLink to="/" end className={linkClass}>Discover</NavLink>
              <NavLink to="/matches" className={linkClass}>Matches</NavLink>
              <button onClick={logout} title={`You are ${me.name} - switch user`} className="ml-1">
                <img src={me.photo} alt={me.name} className="h-8 w-8 rounded-full object-cover ring-2 ring-pink-400" />
              </button>
            </nav>
          )}
        </header>

        {/* The page. key = path, so it re-runs the fade-in on every page change */}
        <main key={location.pathname} className="page-in flex flex-1 flex-col p-4">
          {!me ? (
            <WhoAreYou onPick={pickUser} />
          ) : (
            <Routes>
              <Route path="/" element={<Discover me={me} />} />
              <Route path="/matches" element={<Matches me={me} />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}
