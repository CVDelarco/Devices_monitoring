export default function DevicesHeader({onMenuToggle}) {
  return (
    <header className="w-full text-white bg-sky-800 p-3 font-bold sticky top-0 z-50 flex justify-between items-center">
      Devices Monitoring
      {/* Menu Toggle Button */}
      <button
        onClick={onMenuToggle}
        className="p-2 rounded-lg bg-sky-700 hover:bg-sky-600 transition"
        aria-label="Open menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </header>
  );
}
