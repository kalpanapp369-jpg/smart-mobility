import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bike,
  Bot,
  Building,
  Bus,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  DollarSign,
  Flame,
  Globe2,
  Home,
  Leaf,
  Lightbulb,
  MapPin,
  MapPinned,
  MessageSquare,
  Navigation,
  Navigation2,
  Plane,
  Radio,
  Sparkles,
  TrainFront,
  TrendingDown,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LiveCommuteMap from '@/components/LiveCommuteMap';
import { useAuth } from '@/hooks/useAuth';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';

export default function CommuterHomePage() {
  const { user } = useAuth();
  const { city } = useCity();
  const navigate = useNavigate();

  const [routeMode, setRouteMode] = useState('fastest'); // 'fastest' | 'eco' | 'lowest'
  const [showQuickWidget, setShowQuickWidget] = useState(true);

  const displayName = user?.name ? user.name.split(' ')[0] : 'Ravi';

  // Dynamic route based on city
  const recOrigin = city.defaultOrigin || 'Indiranagar';
  const recDestination = city.defaultDestination || 'Whitefield';

  // Route metrics dynamically change based on selected mode tab
  const routeConfigs = {
    fastest: {
      duration: '30 min',
      savedText: 'Save 13 min',
      trafficText: '22% less traffic',
      color: '#10B981',
      modeDesc: 'Metro Rail + Feeder e-Bike',
    },
    eco: {
      duration: '34 min',
      savedText: 'Save 1.2 kg CO₂',
      trafficText: '100% Electric Transit',
      color: '#0D9488',
      modeDesc: 'Rapid Transit + Walking',
    },
    lowest: {
      duration: '42 min',
      savedText: 'Save ₹85',
      trafficText: '₹25 Flat Fare',
      color: '#3B82F6',
      modeDesc: 'Direct City Express Bus',
    },
  };

  const activeRoute = routeConfigs[routeMode];

  function applyInsight(type) {
    if (type === 'early') {
      toast.success('Departure scheduled 10 mins earlier. Avoiding 18 mins traffic!');
    } else if (type === 'metro') {
      toast.success('Metro route selected! Saved ₹65 and 14 mins.');
      navigate(ROUTES.COMMUTER_TRANSIT);
    } else if (type === 'eco') {
      toast.success('Eco-mode activated! +0.8 kg carbon offset credited.');
      navigate(ROUTES.COMMUTER_ECO);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-12 font-sans antialiased text-slate-800 bg-white">
      
      {/* 0. LIVE HACKATHON TELEMETRY STRIP */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-gradient-to-r from-slate-50 via-white to-slate-50 px-4 py-2.5 shadow-2xs text-xs font-semibold text-slate-600">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-slate-900 font-bold">{city.name} Mobility Grid:</span>
          <span className="text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-md text-[11px]">
            ⚡ 99.4% AI On-Time Rate
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            🚦 Congestion Index: <b className="text-slate-800">22% (Low)</b>
          </span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span className="hidden sm:flex items-center gap-1">
            🌱 Carbon Saved Today: <b className="text-emerald-700">1,842 kg</b>
          </span>
          <span className="hidden md:inline text-slate-300">|</span>
          <span className="hidden md:flex items-center gap-1">
            🚇 Active Fleets: <b className="text-indigo-700">3,420 Units</b>
          </span>
        </div>
      </div>

      {/* 1. TOP HEADER: GREETING & AI MOBILITY SCORE GAUGE */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 flex items-center gap-2">
            Good morning, {displayName} <span className="inline-block animate-bounce [animation-duration:2.5s]">👋</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
            Ai-powered mobility for faster, safer and smarter journeys in {city.name}.
          </p>
        </div>

        {/* AI Mobility Score Card with Animated Ring Gauge */}
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,118,110,0.12)] hover:border-[#0F766E]/40 group">
          {/* Circular Progress Ring */}
          <div className="relative flex h-12 w-12 items-center justify-center">
            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#0F766E] transition-all duration-1000 ease-out"
                strokeDasharray="87, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xs font-black text-slate-900">87</span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                AI Mobility Score
              </span>
              <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-extrabold text-[#166534]">
                Top 5% Tier
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              You're travelling efficiently today.
            </p>
          </div>
        </div>
      </div>

      {/* 2. MAIN 2-COLUMN DASHBOARD GRID */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* ====================================================
            LEFT COLUMN (STATS, QUICK ACTIONS, AI INSIGHTS)
            ==================================================== */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Section: Live Mobility Stats */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Live Mobility Stats
              </h2>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F766E]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F766E]" />
                </span>
                Sensors Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Traffic */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(245,158,11,0.12)] hover:border-amber-300 cursor-pointer group">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-500">Traffic</p>
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                </div>
                <p className="text-lg font-black text-[#D97706] mt-1 tracking-tight">Balanced</p>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full w-3/5" />
                </div>
              </div>

              {/* Metro */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(99,102,241,0.12)] hover:border-indigo-300 cursor-pointer group">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-500">Metro</p>
                  <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                </div>
                <p className="text-lg font-black text-slate-900 mt-1 tracking-tight">3 min</p>
                <p className="text-[10px] text-indigo-600 font-semibold mt-1">🚇 Next on Platform 1</p>
              </div>

              {/* Bus */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(14,165,233,0.12)] hover:border-sky-300 cursor-pointer group">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-500">Bus</p>
                  <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
                </div>
                <p className="text-lg font-black text-slate-900 mt-1 tracking-tight">5 min</p>
                <p className="text-[10px] text-sky-600 font-semibold mt-1">🚌 Feeder Link Ready</p>
              </div>

              {/* CO2 Saved */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(16,185,129,0.12)] hover:border-emerald-300 cursor-pointer group">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-500">CO₂ Saved</p>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <p className="text-lg font-black text-slate-900 mt-1 tracking-tight">3.1 kg</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-1">🌳 +2.4 Trees Impact</p>
              </div>
            </div>
          </div>

          {/* Section: Quick Actions with Micro-Hover Bounce */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 mb-2.5">
              Quick Actions
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#0D6D65] hover:shadow-[0_8px_20px_rgba(15,118,110,0.25)] active:scale-95"
              >
                Plan Trip
              </button>

              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_FARES)}
                className="rounded-xl bg-[#FEF3C7] px-3.5 py-2 text-xs font-bold text-[#92400E] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#FDE68A] hover:shadow-xs active:scale-95"
              >
                Compare Fare
              </button>

              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_TRANSIT)}
                className="rounded-xl bg-[#FFEDD5] px-3.5 py-2 text-xs font-bold text-[#9A3412] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#FED7AA] hover:shadow-xs active:scale-95"
              >
                Metro
              </button>

              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_ALERTS)}
                className="rounded-xl bg-[#FFE4E6] px-3.5 py-2 text-xs font-bold text-[#9F1239] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#FECDD3] hover:shadow-xs active:scale-95"
              >
                Traffic
              </button>

              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_ECO)}
                className="rounded-xl bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#166534] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#BBF7D0] hover:shadow-xs active:scale-95"
              >
                Eco Route
              </button>
            </div>
          </div>

          {/* Section: AI Mobility Insights with 1-Click Triggers */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 mb-2.5">
              AI Mobility Insights
            </h2>
            <div className="space-y-2.5">
              {/* Insight 1 */}
              <div
                onClick={() => applyInsight('early')}
                className="flex items-start justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_12px_24px_rgba(249,115,22,0.08)] cursor-pointer group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 text-base shadow-2xs group-hover:scale-110 transition-transform">
                    ⏰
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight group-hover:text-orange-700 transition-colors">
                      Leave 10 minutes earlier
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Traffic expected to increase after 8:30 AM.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-orange-50 px-2 py-1 text-[10px] font-bold text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors"
                >
                  Apply
                </button>
              </div>

              {/* Insight 2 */}
              <div
                onClick={() => applyInsight('metro')}
                className="flex items-start justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_12px_24px_rgba(59,130,246,0.08)] cursor-pointer group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 text-base shadow-2xs group-hover:scale-110 transition-transform">
                    🚇
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight group-hover:text-blue-700 transition-colors">
                      Take the metro
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Save ₹65 and 14 minutes.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors"
                >
                  Switch
                </button>
              </div>

              {/* Insight 3 */}
              <div
                onClick={() => applyInsight('eco')}
                className="flex items-start justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_12px_24px_rgba(16,185,129,0.08)] cursor-pointer group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 text-base shadow-2xs group-hover:scale-110 transition-transform">
                    🌱
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight group-hover:text-emerald-700 transition-colors">
                      Eco-friendly route
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Reduces approx. 0.8 kg CO₂.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors"
                >
                  Enable
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================
            RIGHT COLUMN (INTERACTIVE MULTI-VEHICLE MAP)
            ==================================================== */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* INTERACTIVE MULTI-VEHICLE MAP WITH FLOATING ROUTE CARD */}
          <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-sm">
            <LiveCommuteMap routeMode={routeMode} />

            {/* FLOATING AI RECOMMENDED ROUTE CARD (TOP RIGHT OVER MAP) */}
            <div className="absolute top-14 right-3.5 w-76 z-[1000] rounded-2xl bg-white/95 backdrop-blur-xl p-4 shadow-[0_16px_36px_rgba(0,0,0,0.14)] border border-white/90 ring-1 ring-black/5 animate-float">
              
              {/* Header Label */}
              <div className="flex items-center justify-between text-xs font-bold text-[#0F766E]">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#0F766E] animate-spin [animation-duration:8s]" />
                  <span>AI Recommended Route</span>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              {/* Route Destination */}
              <h3 className="mt-2 text-sm font-extrabold text-slate-900 tracking-tight">
                {recOrigin} → {recDestination}
              </h3>

              {/* Dynamic Route Metrics */}
              <p className="mt-1 text-[11px] font-medium text-slate-500">
                {activeRoute.duration} • <span className="text-emerald-700 font-bold">{activeRoute.savedText}</span> • {activeRoute.trafficText}
              </p>

              {/* Start Route Button with Glow on Hover */}
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="mt-3.5 w-full rounded-xl bg-[#0F766E] py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#0D6D65] hover:shadow-[0_8px_20px_rgba(15,118,110,0.3)] hover:scale-[1.02] active:scale-95 focus:outline-none"
              >
                [Start Route]
              </button>

              {/* Mode Tabs */}
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setRouteMode('fastest')}
                  className={`rounded-lg px-2.5 py-1 font-bold transition-all duration-150 ${
                    routeMode === 'fastest'
                      ? 'bg-[#D1F4F0] text-[#0F766E] shadow-2xs scale-105'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Fastest
                </button>

                <button
                  type="button"
                  onClick={() => setRouteMode('eco')}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition-all duration-150 ${
                    routeMode === 'eco'
                      ? 'bg-[#D1F4F0] text-[#0F766E] shadow-2xs scale-105'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Eco
                </button>

                <button
                  type="button"
                  onClick={() => setRouteMode('lowest')}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition-all duration-150 ${
                    routeMode === 'lowest'
                      ? 'bg-[#D1F4F0] text-[#0F766E] shadow-2xs scale-105'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Lowest Fare
                </button>
              </div>
            </div>
          </div>

          {/* Section: Upcoming Trips (Under Map with Hover Lift) */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 mb-2.5">
              Upcoming Trips
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] hover:border-[#0F766E]/40 group">
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                  {city.defaultOrigin} → {city.defaultDestination}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sunday • 8:00 AM
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  <span className="flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-100">
                    🚗 24 min
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-100">
                    🚦 Low traffic
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-100 font-bold text-slate-900">
                    💰 ₹145
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 border border-emerald-100 text-emerald-700 font-semibold">
                    🌱 0.8 kg CO₂
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="self-start sm:self-center rounded-xl border border-slate-800 bg-white px-4 py-2 text-xs font-bold text-slate-800 transition-all duration-200 hover:bg-slate-900 hover:text-white hover:scale-105 active:scale-95 shadow-2xs"
              >
                [View Route]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FLOATING BOTTOM RIGHT WIDGET & AI ASSISTANT FAB */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        
        {/* Quick Suggestion Box */}
        {showQuickWidget && (
          <div className="w-72 rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.12)] ring-1 ring-black/5 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-900">Where do you want to go?</p>
              <button
                type="button"
                onClick={() => setShowQuickWidget(false)}
                className="text-slate-400 hover:text-slate-600 p-0.5 transition-colors"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 mb-2.5">Quick suggestions:</p>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 text-center text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-[#0F766E] hover:bg-[#D1F4F0]/40 hover:text-[#0F766E] hover:scale-102 active:scale-95"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 text-center text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-[#0F766E] hover:bg-[#D1F4F0]/40 hover:text-[#0F766E] hover:scale-102 active:scale-95"
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_PLAN)}
                className="rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 text-center text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-[#0F766E] hover:bg-[#D1F4F0]/40 hover:text-[#0F766E] hover:scale-102 active:scale-95"
              >
                Airport
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.COMMUTER_TRANSIT)}
                className="rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 text-center text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-[#0F766E] hover:bg-[#D1F4F0]/40 hover:text-[#0F766E] hover:scale-102 active:scale-95"
              >
                Nearest Metro
              </button>
            </div>
          </div>
        )}

        {/* AI Assistant FAB with Ambient Glow */}
        <button
          type="button"
          onClick={() => navigate(ROUTES.COMMUTER_ASSISTANT)}
          className="flex items-center gap-2 rounded-full bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_25px_rgba(15,118,110,0.35)] transition-all duration-200 hover:bg-[#0D6D65] hover:scale-105 hover:shadow-[0_12px_32px_rgba(15,118,110,0.5)] active:scale-95 focus:outline-none"
        >
          <Sparkles className="h-4 w-4 animate-spin [animation-duration:10s]" />
          <span>AI assistant</span>
        </button>
      </div>
    </div>
  );
}
