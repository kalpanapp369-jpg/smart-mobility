import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import { useAuth } from '@/hooks/useAuth';
import { getNavItems } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';

function resolveTitle(pathname, fallback) {
  if (pathname.startsWith(ROUTES.COMMUTER_PLAN)) return 'Plan a Trip';
  if (pathname.startsWith(ROUTES.COMMUTER_FARES)) return 'Multi-Modal Fare Compare';
  if (pathname.startsWith(ROUTES.COMMUTER_TRANSIT)) return 'Live Metro & Transit Timetable';
  if (pathname.startsWith(ROUTES.COMMUTER_ALERTS)) return 'Live City Traffic & Disruption Alerts';
  if (pathname.startsWith(ROUTES.COMMUTER_ECO)) return 'Eco-Score & Carbon Savings';
  if (pathname.startsWith(ROUTES.COMMUTER_ASSISTANT)) return 'RouteWise AI Transit Assistant';
  if (pathname.startsWith('/commuter/trips/')) return 'Trip Details';
  if (pathname.startsWith(ROUTES.DRIVER_CHARGING)) return 'EV Fast Charging Hubs';
  if (pathname.startsWith(ROUTES.DRIVER_EARNINGS)) return 'Driver Earnings & Payout';
  if (pathname.startsWith(ROUTES.DRIVER_HEATMAPS)) return 'Surge & Demand Heatmaps';
  if (pathname.startsWith(ROUTES.DRIVER_SAFETY)) return 'Driver Safety & SOS';
  if (pathname.startsWith(ROUTES.DRIVER_HISTORY)) return 'Trip History';
  if (pathname.startsWith('/driver/trips/')) return 'Active Mission Navigation';
  if (pathname === ROUTES.DRIVER) return 'Driver Shift Cockpit';
  if (pathname === ROUTES.COMMUTER) return 'Commuter Dashboard';
  if (pathname.startsWith('/admin/trips/')) return 'Trip Details';
  if (pathname.startsWith(ROUTES.ADMIN_TRAFFIC)) return 'Smart Traffic & Signal Control';
  if (pathname.startsWith(ROUTES.ADMIN_GRID)) return 'EV Charging Grid & Energy Manager';
  if (pathname.startsWith(ROUTES.ADMIN_ANALYTICS)) return 'City Mobility Analytics & Carbon Impact';
  if (pathname.startsWith(ROUTES.ADMIN_TRIPS)) return 'Trip Dispatch & AI Assignment';
  if (pathname.startsWith(ROUTES.ADMIN_FLEET)) return 'EV Fleet & Telemetry Management';
  if (pathname.startsWith(ROUTES.ADMIN_USERS)) return 'User & Pilot Directory';
  if (pathname === ROUTES.ADMIN) return 'Operations Command Console';
  return fallback;
}

export default function DashboardLayout({ title }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = getNavItems(user?.role);
  const pageTitle = resolveTitle(pathname, title);

  return (
    <div className="min-h-svh bg-white text-slate-800 selection:bg-[#0F9D8B]/20 selection:text-[#0F9D8B]">
      <Sidebar items={items} open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="min-w-0 md:pl-60 flex flex-col min-h-screen bg-white">
        <Topbar
          title={pageTitle}
          user={user}
          onMenuClick={() => setMobileOpen(true)}
          onLogout={() => logout()}
        />
        <main className="flex-1 min-w-0 overflow-x-hidden p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full bg-white">
          <div key={pathname} className="rw-page">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
