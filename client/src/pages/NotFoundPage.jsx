import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, MapPinned } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardPath } from '@/utils/navigation';

export default function NotFoundPage() {
  const { user, isAuthenticated } = useAuth();
  const returnPath = isAuthenticated && user?.role ? getDashboardPath(user.role) : ROUTES.HOME || '/';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#161B2E] px-4 text-[#F3F5F8] selection:bg-[#4FD8C4]/20 selection:text-[#4FD8C4]">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-[#4FD8C4]/[0.06] blur-[120px]" />
      </div>

      <div className="rw-page relative z-10 w-full max-w-md rounded-3xl border border-white/[0.08] bg-[#1D2338] p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Lost Route Motif Illustration */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#161B2E] border border-white/[0.08] shadow-inner relative">
          <MapPinned className="h-7 w-7 text-[#4FD8C4]" />
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB648] opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#FFB648] items-center justify-center">
              <AlertTriangle className="h-2.5 w-2.5 text-[#161B2E]" />
            </span>
          </span>
        </div>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FFB648]/10 text-[#FFB648] border border-[#FFB648]/20 mb-3">
          404 · Route Not Found
        </span>

        <h1 className="font-display font-semibold text-2xl text-[#F3F5F8] tracking-tight">
          Off the mapped corridor
        </h1>
        <p className="mt-2 text-sm text-[#A8AEC2] leading-relaxed">
          The waypoint or destination you navigated to does not exist in the RouteWise AI network.
        </p>

        {/* Broken Route Line SVG */}
        <div className="my-6 py-2 px-4 rounded-xl bg-[#161B2E]/60 border border-white/[0.04]">
          <svg viewBox="0 0 240 30" fill="none" className="w-full h-auto">
            <path
              d="M 10,15 L 100,15"
              stroke="#4FD8C4"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <circle cx="10" cy="15" r="4" fill="#4FD8C4" />
            <circle cx="100" cy="15" r="4" fill="#FFB648" />
            <path
              d="M 140,15 L 230,15"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <circle cx="230" cy="15" r="4" fill="rgba(255,255,255,0.2)" />
          </svg>
        </div>

        <Link
          to={returnPath}
          className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#4FD8C4] text-[#161B2E] font-semibold text-sm hover:bg-[#3ECBB7] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_15px_rgba(79,216,196,0.3)] hover:shadow-[0_0_24px_rgba(79,216,196,0.45)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{isAuthenticated ? 'Return to dashboard' : 'Return to home'}</span>
        </Link>
      </div>
    </div>
  );
}
