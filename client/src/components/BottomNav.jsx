import { NavLink } from 'react-router-dom';

/**
 * Fixed mobile-first bottom navigation bar with Home, History, and About tabs.
 * Each tab has a minimum 64px height touch target and filled icon when active.
 */
const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/history', label: 'History', icon: 'history' },
  { to: '/about', label: 'About', icon: 'info' },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-md py-gutter-sm"
    >
      <div className="grid grid-cols-3 gap-gutter-xs">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `min-h-[64px] rounded-md flex flex-col items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-xs transition-colors duration-state-change ${
                isActive
                  ? 'bg-light-surface-variant text-light-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`material-symbols-outlined text-[28px] ${
                    isActive ? 'icon-filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
