import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FileSpreadsheet,
  FileText,
  Flame,
  Globe2,
  Leaf,
  Layers,
  MapPin,
  PieChart as PieIcon,
  Radio,
  RefreshCw,
  RotateCcw,
  Shield,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { useCity } from '@/context/CityContext';

const MODAL_SPLIT_DATA = [
  { name: 'Metro Transit', value: 44, color: '#0F766E' },
  { name: 'EV Smart Cabs', value: 28, color: '#10B981' },
  { name: 'Electric Bus', value: 20, color: '#3B82F6' },
  { name: 'Micro e-Bikes', value: 8, color: '#F59E0B' },
];

const WEEKLY_PASSENGER_DATA = [
  { day: 'Mon', passengers: 42000, co2Saved: 5.2 },
  { day: 'Tue', passengers: 45000, co2Saved: 5.6 },
  { day: 'Wed', passengers: 48000, co2Saved: 6.0 },
  { day: 'Thu', passengers: 44000, co2Saved: 5.4 },
  { day: 'Fri', passengers: 52000, co2Saved: 6.8 },
  { day: 'Sat', passengers: 38000, co2Saved: 4.8 },
  { day: 'Sun', passengers: 31000, co2Saved: 3.9 },
];

export default function AdminAnalyticsPage() {
  const { city } = useCity();

  const [generatingReport, setGeneratingReport] = useState(false);

  function handleDownloadReport(type) {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      toast.success(`📊 ${city.name} City Mobility & Carbon Impact Report exported as ${type}!`);
    }, 1000);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 shadow-xs">
              <BarChart3 className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              City Mobility Analytics & Carbon Impact
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Multi-modal commuter mode share, greenhouse gas reduction metrics, and town planning reports for <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className="text-xs font-bold transition-all hover:scale-105"
            loading={generatingReport}
            onClick={() => handleDownloadReport('CSV')}
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>Export CSV</span>
          </Button>

          <Button
            type="button"
            className="text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white shadow-md shadow-[#0F766E]/20 transition-all hover:scale-105 hover:shadow-lg"
            loading={generatingReport}
            onClick={() => handleDownloadReport('Executive PDF')}
          >
            <Download className="h-4 w-4" />
            <span>Download Executive Report</span>
          </Button>
        </div>
      </div>

      {/* 2. MACRO IMPACT METRICS WITH HOVER LIFTS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Weekly Ridership</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-[#0F766E] transition-colors">300,000</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">+12% vs last month</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-blue transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Public Transit Share</p>
          <p className="text-2xl font-black text-teal-800 mt-1 group-hover:text-teal-900 transition-colors">64.0%</p>
          <p className="text-[10px] text-teal-700 font-semibold mt-0.5">Metro & e-Buses</p>
        </div>

        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1 group-hover:text-emerald-950 transition-colors">
            <Leaf className="h-3.5 w-3.5 text-emerald-600 group-hover:rotate-12 transition-transform" /> CO₂ Abated
          </p>
          <p className="text-2xl font-black text-emerald-950 mt-1">37.7 Tons</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Weekly net reduction</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Trees Equivalent</p>
          <p className="text-2xl font-black text-emerald-700 mt-1 group-hover:scale-105 transition-transform origin-left">1,840</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Urban trees planted</p>
        </div>
      </div>

      {/* 3. CHARTS GRID (2-COLUMN) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Weekly Commuter Ridership & Carbon Reduction (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#0F766E]" />
                <h3 className="text-sm font-black text-slate-900">
                  Weekly Commuter Ridership Volume
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                Daily Citizens Transported
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_PASSENGER_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderRadius: '16px',
                      border: 'none',
                      color: '#FFF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="passengers" name="Passengers" fill="#0F766E" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Modal Share Breakdown (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <PieIcon className="h-4 w-4 text-[#0F766E]" />
                <h3 className="text-sm font-black text-slate-900">
                  Multi-Modal Transit Split
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                Mode Share
              </span>
            </div>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MODAL_SPLIT_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                  >
                    {MODAL_SPLIT_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderRadius: '16px',
                      border: 'none',
                      color: '#FFF',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
              {MODAL_SPLIT_DATA.map((item) => (
                <div key={item.name} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <div className="leading-tight">
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-[10px] text-slate-500 font-semibold">{item.value}% Share</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
