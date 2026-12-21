// Small "what's happening" helpers shared by the pages

// A spinning pink circle while we wait for the API
export function Spinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 text-gray-400">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-200 border-t-pink-500" />
      <p className="text-sm">{text}</p>
    </div>
  );
}

// A friendly message when the server is down
export function ErrorBox({ onRetry }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
      <div className="text-5xl">🔌</div>
      <h2 className="text-xl font-bold text-gray-800">Can't reach the server</h2>
      <p className="text-sm text-gray-500">
        Is the API running? Try <code className="rounded bg-gray-100 px-1">npm run dev</code> in /server.
      </p>
      <button onClick={onRetry} className="brand-bg rounded-full px-5 py-2 font-semibold text-white shadow">
        Try again
      </button>
    </div>
  );
}

// "Nothing here" message (no more cards, no matches yet...)
export function Empty({ emoji, title, text }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
      <div className="animate-bounce text-6xl">{emoji}</div>
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}
