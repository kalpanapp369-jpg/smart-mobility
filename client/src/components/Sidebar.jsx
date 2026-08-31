import { NavLink } from 'react-router-dom';
import { Sparkles, X, Activity } from 'lucide-react';
import { cn } from '@/utils/cn';

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;
  const classes = ({ isActive }) =>
    cn(
      'group relative flex min-h-10 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8B]',
      isActive
        ? 'bg-gradient-to-r from-[#D1F4F0] to-[#E6FBF8] text-[#0F766E] shadow-sm shadow-[#0F9D8B]/10 font-bold border border-[#0F9D8B]/20'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950 hover:translate-x-1'
    );

  if (item.disabled) {
    return (
      <span className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm text-slate-400">
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {item.label}
        <span className="ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
          Soon
        </span>
      </span>
    );
  }

  if (item.href) {
    return (
      <a href={item.href} onClick={onNavigate} className={classes({ isActive: false })}>
        {Icon && <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />}
        {item.label}
      </a>
    );
  }

  return (
    <NavLink to={item.to} end={item.end} onClick={onNavigate} className={classes}>
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-[#0F9D8B]" />
          )}
          {Icon && (
            <Icon
              className={cn(
                'h-4 w-4 transition-all duration-200 stroke-[2.2]',
                isActive ? 'text-[#0F766E] scale-110' : 'text-slate-500 group-hover:text-slate-900 group-hover:scale-110'
              )}
              aria-hidden="true"
            />
          )}
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ items, open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-30 bg-slate-900/20 backdrop-blur-xs animate-backdrop-in md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-slate-200/80 bg-white p-4',
          'transition-transform duration-200 ease-out md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Logo Header */}
        <div className="mb-6 flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900">
            {/* Cyan/Blue Route Icon with Glow */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F9D8B] to-[#0284C7] shadow-sm shadow-[#0F9D8B]/30 text-white">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19 L10 5 L16 14 L20 8" />
                <circle cx="4" cy="19" r="2" fill="white" />
                <circle cx="20" cy="8" r="2" fill="white" />
              </svg>
            </div>
            <div className="leading-none">
              <div className="flex items-center">
                <span className="text-lg font-black tracking-tight text-slate-950">RouteWise</span>
                <span className="ml-1 text-lg font-black text-[#0F9D8B]">AI</span>
              </div>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-0.5">Smart Mobility</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Menu List */}
        <nav className="flex flex-col gap-1.5 flex-1" aria-label="Primary">
          {items.map((item) => (
            <NavItem key={item.label} item={item} onNavigate={onClose} />
          ))}
        </nav>

        {/* Sidebar Footer: AI Engine Status */}
        <div className="mt-auto pt-4 border-t border-slate-100 px-2">
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-slate-800 leading-none">Gemini 2.0 Transit AI</p>
              <p className="text-[10px] font-medium text-slate-400 truncate mt-0.5">Real-Time Routing Active</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
