import {
  Activity,
  AlertTriangle,
  BarChart3,
  BatteryCharging,
  Calendar,
  Clock,
  Coins,
  Compass,
  Cpu,
  Flame,
  Gauge,
  LayoutGrid,
  Leaf,
  MapPinned,
  MessageSquare,
  Radio,
  Shield,
  TrafficCone,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { ROLES } from '@/constants/roles';

export function getNavItems(role) {
  if (role === ROLES.DRIVER) {
    return [
      { to: ROUTES.DRIVER, label: 'Cockpit & Missions', icon: Truck, end: true },
      { to: ROUTES.DRIVER_CHARGING, label: 'EV Fast Chargers', icon: BatteryCharging },
      { to: ROUTES.DRIVER_EARNINGS, label: 'Earnings & Payout', icon: Coins },
      { to: ROUTES.DRIVER_HEATMAPS, label: 'Surge Heatmaps', icon: Flame },
      { to: ROUTES.DRIVER_HISTORY, label: 'Trip History', icon: Clock },
      { to: ROUTES.DRIVER_SAFETY, label: 'Safety & SOS', icon: Shield },
    ];
  }

  if (role === ROLES.ADMIN) {
    return [
      { to: ROUTES.ADMIN, label: 'Command Console', icon: LayoutGrid, end: true },
      { to: ROUTES.ADMIN_TRAFFIC, label: 'Traffic & Signals', icon: Activity },
      { to: ROUTES.ADMIN_GRID, label: 'EV Energy Grid', icon: Zap },
      { to: ROUTES.ADMIN_FLEET, label: 'Fleet Management', icon: Truck },
      { to: ROUTES.ADMIN_TRIPS, label: 'Trip Missions', icon: MapPinned },
      { to: ROUTES.ADMIN_ANALYTICS, label: 'Mobility Analytics', icon: BarChart3 },
      { to: ROUTES.ADMIN_USERS, label: 'User Directory', icon: Users },
    ];
  }

  return [
    { to: ROUTES.COMMUTER, label: 'Dashboard', icon: LayoutGrid, end: true },
    { to: ROUTES.COMMUTER_PLAN, label: 'Plan Trip', icon: Compass },
    { to: ROUTES.COMMUTER_FARES, label: 'Fare Compare', icon: Gauge },
    { to: ROUTES.COMMUTER_TRANSIT, label: 'Metro Timetable', icon: Calendar },
    { to: ROUTES.COMMUTER_ALERTS, label: 'Traffic Alerts', icon: AlertTriangle },
    { to: ROUTES.COMMUTER_ECO, label: 'Eco Savings', icon: Leaf },
    { to: ROUTES.COMMUTER_ASSISTANT, label: 'AI Assistant', icon: MessageSquare },
  ];
}
