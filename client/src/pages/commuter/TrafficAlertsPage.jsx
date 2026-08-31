import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Flame,
  Info,
  Layers,
  MapPin,
  MessageSquare,
  Navigation,
  Plus,
  Radio,
  Share2,
  Shield,
  ShieldAlert,
  Sparkles,
  ThumbsUp,
  TrendingDown,
  TrendingUp,
  Umbrella,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';

export default function TrafficAlertsPage() {
  const { city } = useCity();
  const navigate = useNavigate();

  const [filterSeverity, setFilterSeverity] = useState('all');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportForm, setReportForm] = useState({
    corridor: '',
    incidentType: 'jam',
    description: '',
  });

  const alerts = city.trafficAlerts || [];

  // Filter alerts based on active category
  const filteredAlerts = useMemo(() => {
    if (filterSeverity === 'all') return alerts;
    if (filterSeverity === 'severe') return alerts.filter((a) => a.severity === 'high');
    if (filterSeverity === 'moderate') return alerts.filter((a) => a.severity === 'moderate');
    if (filterSeverity === 'low') return alerts.filter((a) => a.severity === 'low');
    return alerts;
  }, [alerts, filterSeverity]);

  const severeCount = alerts.filter((a) => a.severity === 'high').length;
  const moderateCount = alerts.filter((a) => a.severity === 'moderate').length;
  const lowCount = alerts.filter((a) => a.severity === 'low').length;

  function handleRerouteBypass(alert) {
    toast.success(`AI Detour activated: Bypassing ${alert.location}! Loading Plan Trip.`);
    navigate(ROUTES.COMMUTER_PLAN);
  }

  function handleUpvote(alertLocation) {
    toast.success(`Thanks for verifying traffic status at ${alertLocation}!`);
  }

  function handleReportSubmit(e) {
    e.preventDefault();
    if (!reportForm.corridor.trim()) {
      toast.error('Please specify the road or corridor name');
      return;
    }
    toast.success('Incident reported! City Traffic Operations AI is verifying.');
    setReportModalOpen(false);
    setReportForm({ corridor: '', incidentType: 'jam', description: '' });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER & RADAR BADGE */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
              <ShieldAlert className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              {city.name} Live Traffic & Incident Radar
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time bottleneck telemetry, flyover diversions, and AI bypass routes across <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            className="text-xs"
            onClick={() => setReportModalOpen(true)}
          >
            <Plus className="h-4 w-4" />
            <span>Report Incident</span>
          </Button>

          <div className="flex items-center gap-2 rounded-2xl bg-white border border-slate-200/90 px-4 py-2 shadow-2xs text-xs font-bold text-slate-800">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
            </span>
            <span>Live Radar Active</span>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME CITY CONGESTION METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {/* City Congestion Index */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">City Congestion Index</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-slate-950">24%</span>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
              Moderate Peak
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Grid velocity: 26 km/h avg</p>
        </div>

        {/* Severe Bottlenecks */}
        <div className="rounded-3xl border border-rose-200/90 bg-gradient-to-br from-rose-50/50 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-rose-700 uppercase flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Severe Jams
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-rose-950">{severeCount} Corridors</span>
          </div>
          <p className="text-[10px] text-rose-700 font-semibold mt-1">Delays over +15 mins</p>
        </div>

        {/* Moderate Slowdowns */}
        <div className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/50 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-amber-700 uppercase flex items-center gap-1">
            <Activity className="h-3 w-3" />
            Moderate Slowdowns
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-amber-950">{moderateCount} Stretches</span>
          </div>
          <p className="text-[10px] text-amber-700 font-semibold mt-1">Delays under 8 mins</p>
        </div>

        {/* Clear Expressways */}
        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/50 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-emerald-700 uppercase flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Clear Corridors
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-emerald-950">{lowCount + 4} Free</span>
          </div>
          <p className="text-[10px] text-emerald-700 font-semibold mt-1">Fast cruising &gt; 50 km/h</p>
        </div>
      </div>

      {/* 3. FILTER TABS STRIP */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 p-3 shadow-2xs">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-700">Filter Disruption Stream:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterSeverity('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              filterSeverity === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Incidents ({alerts.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterSeverity('severe')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              filterSeverity === 'severe'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🚨 Severe Jams ({severeCount})
          </button>

          <button
            type="button"
            onClick={() => setFilterSeverity('moderate')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              filterSeverity === 'moderate'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🟡 Moderate ({moderateCount})
          </button>

          <button
            type="button"
            onClick={() => setFilterSeverity('low')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              filterSeverity === 'low'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🟢 Minor / Normal ({lowCount})
          </button>
        </div>
      </div>

      {/* 4. DISRUPTION ALERT CARDS FEED */}
      <div className="space-y-4">
        {filteredAlerts.map((alert, index) => {
          const isSevere = alert.severity === 'high';
          const isModerate = alert.severity === 'moderate';

          const badgeColor = isSevere
            ? 'bg-rose-100 text-rose-900 border-rose-200'
            : isModerate
            ? 'bg-amber-100 text-amber-900 border-amber-200'
            : 'bg-emerald-100 text-emerald-900 border-emerald-200';

          const cardBorder = isSevere
            ? 'border-rose-200/90 hover:border-rose-400'
            : isModerate
            ? 'border-amber-200/90 hover:border-amber-400'
            : 'border-slate-200/90 hover:border-slate-300';

          return (
            <div
              key={index}
              className={`rounded-3xl border bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${cardBorder} flex flex-col md:flex-row md:items-center justify-between gap-5 group`}
            >
              {/* Left Details */}
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className={`flex h-3 w-3 rounded-full ${isSevere ? 'bg-rose-500 animate-ping' : isModerate ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md border ${badgeColor}`}>
                    {alert.type || 'Traffic Jam'} • {alert.severity.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold">
                    Live Telemetry Feed
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-950 group-hover:text-[#0F766E] transition-colors">
                  {alert.location}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {alert.description}
                </p>

                {/* AI Bypass Suggestion Box */}
                <div className="rounded-2xl border border-[#0F766E]/20 bg-[#D1F4F0]/30 p-3 text-xs text-slate-700 space-y-1">
                  <p className="font-extrabold text-[#0F766E] flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI Recommended Detour Bypass:
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {alert.bypassSuggestion || `Take parallel transit corridor or switch to ${city.name} Metro to bypass ${alert.location}.`}
                  </p>
                </div>
              </div>

              {/* Right Metrics & Action */}
              <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-5">
                <div className="text-left md:text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Estimated Delay</p>
                  <p className="text-xl font-black text-slate-950 mt-0.5">
                    {alert.delay || '+15 mins'}
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleUpvote(alert.location)}
                    className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-2 text-slate-600 hover:text-slate-900 transition-all text-xs font-bold flex items-center gap-1"
                    title="Verify / Upvote Incident"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>38</span>
                  </button>

                  <Button
                    type="button"
                    className="w-full sm:w-auto text-xs font-bold"
                    onClick={() => handleRerouteBypass(alert)}
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Reroute via AI Bypass</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. INCIDENT REPORT MODAL */}
      {reportModalOpen && (
        <Modal
          open={reportModalOpen}
          onClose={() => setReportModalOpen(false)}
          title="Report a Road Incident or Bottleneck"
        >
          <form onSubmit={handleReportSubmit} className="space-y-4 py-2 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Corridor / Road Name
              </label>
              <input
                type="text"
                placeholder={`e.g. ${city.name} Outer Ring Road near Junction`}
                value={reportForm.corridor}
                onChange={(e) => setReportForm({ ...reportForm, corridor: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Incident Category
              </label>
              <select
                value={reportForm.incidentType}
                onChange={(e) => setReportForm({ ...reportForm, incidentType: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              >
                <option value="jam">Heavy Traffic Jam</option>
                <option value="metro_work">Metro Construction Diversion</option>
                <option value="breakdown">Vehicle Breakdown / Stall</option>
                <option value="waterlog">Monsoon Waterlogging</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Additional Details (Optional)
              </label>
              <textarea
                rows="3"
                placeholder="Describe lane blockage or recommended workaround..."
                value={reportForm.description}
                onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                className="w-1/2"
                onClick={() => setReportModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="w-1/2">
                Submit Report
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
