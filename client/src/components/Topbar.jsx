import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Menu, Search, Sparkles, Zap } from 'lucide-react';
import { cn } from '@/utils/cn';
import Button from '@/components/Button';
import CitySelector from '@/components/CitySelector';
import { ROUTES } from '@/constants/routes';

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'R';
}

export default function Topbar({ title, user, onMenuClick, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    function onKey(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const displayName = user?.name ? user.name.split(' ')[0] : 'Ravi';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl px-4 sm:px-8">
      {/* Left: Breadcrumb & Mobile Menu Toggle */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100 md:hidden"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium truncate">
          <span className="hidden sm:inline">Workspace</span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span className="font-bold text-slate-900 truncate">{title}</span>
        </div>
      </div>

      {/* Center/Right: Quick Search Command Bar */}
      <div className="hidden lg:flex items-center flex-1 max-w-sm mx-4">
        <button
          type="button"
          onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
          className="w-full flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-400 hover:border-[#0F9D8B]/40 hover:bg-white hover:text-slate-600 shadow-2xs transition-all group"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0F9D8B] transition-colors" />
            <span>Search routes, stations, hubs...</span>
          </span>
          <kbd className="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-mono text-slate-400">⌘K</kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* City Selector */}
        <CitySelector />

        {/* Notifications */}
        <button
          type="button"
          onClick={() => navigate(ROUTES.COMMUTER_ALERTS)}
          className="relative rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-white" aria-hidden="true" />
        </button>

        {/* User Profile */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className={cn(
              'flex items-center gap-2 rounded-full border border-transparent py-1 pl-1 pr-2 transition-all',
              'hover:bg-slate-50 hover:border-slate-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8B]'
            )}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 text-xs font-bold text-white shadow-xs overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt={displayName}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span>{initials(user?.name || 'Ravi')}</span>
            </div>
            <span className="text-xs font-semibold text-slate-800 hidden sm:inline">{displayName}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl animate-in fade-in zoom-in-95 duration-100 z-50"
            >
              <div className="px-2.5 py-2">
                <p className="text-sm font-semibold text-slate-900">{user?.name || 'Ravi'}</p>
                <p className="truncate text-xs text-slate-500">{user?.email || 'ravi@example.com'}</p>
              </div>
              <div className="my-1 border-t border-slate-100" />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs font-medium text-slate-700 hover:text-red-600"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout?.();
                }}
              >
                <LogOut className="h-3.5 w-3.5 mr-2" />
                Sign out
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
