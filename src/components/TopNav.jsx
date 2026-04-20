import { Link, useLocation } from 'react-router-dom';

function TopNav() {
  const location = useLocation();

  if (location.pathname !== '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="text-xl">
          🧠
        </span>
        <strong className="text-base font-bold text-[#3B82F6]">AI Native School</strong>
      </div>
      <div className="flex items-center gap-3">
        <Link
          to="/pricing"
          className="rounded-full px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-100 active:scale-95"
        >
          Plans
        </Link>
        <Link
          to="/onboarding"
          className="rounded-full bg-[#3B82F6] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-600 active:scale-95"
        >
          Start Free →
        </Link>
      </div>
    </header>
  );
}

export default TopNav;
