import { Link, useLocation } from 'react-router-dom';
import { House, BookOpen, MessageCircle, BarChart2, Star } from 'lucide-react';

function BottomNav() {
  const location = useLocation();

  const tabs = [
    { label: 'Home', icon: House, to: '/dashboard' },
    { label: 'Learn', icon: BookOpen, to: '/lesson' },
    { label: 'Doubt', icon: MessageCircle, to: '/doubt' },
    { label: 'Progress', icon: BarChart2, to: '/progress' },
    { label: 'Plans', icon: Star, to: '/pricing' },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 h-16 border-t bg-white shadow-lg"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Bottom navigation"
    >
      <ul className="grid h-full grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.to;
          const activeClass = isActive ? 'text-[#3B82F6]' : 'text-gray-500';

          return (
            <li key={tab.to}>
              <Link
                to={tab.to}
                className={`flex h-full flex-col items-center justify-center gap-1 transition-all active:scale-95 ${activeClass} ${
                  isActive ? '' : 'hover:text-gray-700'
                }`}
              >
                <Icon size={18} />
                <span className="text-[11px] leading-none">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default BottomNav;
