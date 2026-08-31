import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Flame,
  Globe2,
  Layers,
  MapPin,
  Play,
  Radio,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Timer,
  TrafficCone,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function AdminTrafficPage() {
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [optimizingWave, setOptimizingWave] = useState(false);
  const [selectedJunction, setSelectedJunction] = useState(null);
  const [signalOverrideModal, setSignalOverrideModal] = useState(false);

  const intersections = useMemo(() => {
    const p = cityPlaces;
    const p0 = p[0]?.label?.split(',')[0] || `${city.name} Central`;
    const p1 = p[1]?.label?.split(',')[0] || `${city.name} Tech Corridor`;
    const p2 = p[2]?.label?.split(',')[0] || `${city.name} Airport Road`;
    const p3 = p[3]?.label?.split(',')[0] || `${city.name} Financial District`;

    return [
      {
        id: 'j-1',
        name: `${p1} Express Junction`,
        status: 'AI Green Wave Active',
        currentSignal: 'green',
        greenTimeSec: 45,
        redTimeSec: 25,
        carsPerMin: 142,
        queueLengthMeters: 40,
        congestionLevel: 'low',
      },
      {
        id: 'j-2',
        name: `${p0} Main Interchange`,
        status: 'High Volume Rebalancing',
        currentSignal: 'green',
        greenTimeSec: 55,
        redTimeSec: 35,
        carsPerMin: 218,
        queueLengthMeters: 110,
        congestionLevel: 'medium',
      },
      {
        id: 'j-3',
        name: `${p3} Flyover Entry`,
        status: 'Optimal Flow',
        currentSignal: 'red',
        greenTimeSec: 35,
        redTimeSec: 30,
        carsPerMin: 98,
        queueLengthMeters: 30,
        congestionLevel: 'low',
      },
      {
        id: 'j-4',
        name: `${p2} Highway Toll Plaza`,
        status: 'Peak Flow Adaptation',
        currentSignal: 'green',
        greenTimeSec: 60,
        redTimeSec: 40,
        carsPerMin: 280,
        queueLengthMeters: 140,
        congestionLevel: 'high',
      },
    ];
  }, [cityPlaces, city.name]);

  function triggerAiGreenWave() {
    setOptimizingWave(true);
    setTimeout(() => {
      setOptimizingWave(false);
      toast.success(`⚡ Gemini 2.5: AI Green Wave synchronized across 42 junctions in ${city.name}! Average delay reduced by 28%.`, {
        duration: 5000,
      });
    }, 1200);
  }

  function handleEmergencyOverride(junction) {
    setSelectedJunction(junction);
    setSignalOverrideModal(true);
  }

  function confirmEmergencyGreen() {
    setSignalOverrideModal(false);
    toast.success(`🚨 Emergency Green Corridor cleared at ${selectedJunction?.name}! Signal held GREEN for 60s.`, {
      icon: '🚨',
      duration: 5000,
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-100 text-amber-800 shadow-xs">
              <Activity className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Smart Traffic Signals & Corridor Control
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time AI adaptive signal timing, emergency green corridors, and junction queue telemetry in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            className="text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white shadow-md shadow-[#0F766E]/20 transition-all hover:scale-105 hover:shadow-lg"
            loading={optimizingWave}
            onClick={triggerAiGreenWave}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-spin" />
            <span>Optimize City Green Wave</span>
          </Button>
        </div>
      </div>

      {/* 2. TRAFFIC TELEMETRY METRICS WITH HOVER EFFECTS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Synchronized Signals</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-[#0F766E] transition-colors">100%</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">42 AI-Controlled Junctions</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Average Wait Time</p>
          <p className="text-2xl font-black text-emerald-700 mt-1 group-hover:scale-105 transition-transform origin-left">28 Sec</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">-34% with AI Green Wave</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-blue transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Hourly Vehicle Flow</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-blue-700 transition-colors">18,400</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Peak Corridor Volume</p>
        </div>

        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1 group-hover:text-emerald-950 transition-colors">
            <Zap className="h-3 w-3 text-emerald-600 group-hover:scale-110 transition-transform" /> Fuel / Idling Saved
          </p>
          <p className="text-2xl font-black text-emerald-950 mt-1">3,420 L</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Reduced city idling</p>
        </div>
      </div>

      {/* 3. AI GREEN WAVE EXPLAINER BANNER (WITH HOVER ELEVATION) */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-850 text-white p-6 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300 border border-teal-500/30">
              <Cpu className="h-3.5 w-3.5 text-teal-400 animate-spin" />
              Dynamic Wave Control
            </span>
            <h3 className="text-lg font-black text-white group-hover:text-teal-200 transition-colors">
              What is the RouteWise AI Green Wave?
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Our neural network synchronizes consecutive traffic signals along {city.name}'s main corridors, allowing platoons of buses, EV cabs, and commuter vehicles to pass multiple intersections without stopping at red lights.
            </p>
          </div>

          <button
            type="button"
            onClick={triggerAiGreenWave}
            className="rounded-2xl bg-[#0F766E] hover:bg-[#0D655E] text-white px-5 py-3 text-xs font-black transition-all hover:scale-108 hover:shadow-lg shadow-md shrink-0 border border-white/20 flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Simulate Green Wave Corridor</span>
          </button>
        </div>
      </div>

      {/* 4. LIVE INTERSECTION CONTROLLERS GRID */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
            Live Intelligent Intersections ({intersections.length} Key Hubs)
          </h2>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
            Real-Time Edge Controllers Active
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {intersections.map((j) => {
            const isGreen = j.currentSignal === 'green';

            return (
              <div
                key={j.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0F766E]/40 transition-all duration-300 space-y-4 flex flex-col justify-between group"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0F766E] transition-colors">{j.name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">{j.status}</p>
                  </div>

                  {/* Signal Light Indicator with Real Glowing Animation */}
                  <div className="flex items-center gap-2 rounded-2xl bg-slate-950 p-2 border border-slate-800 shadow-md">
                    <span
                      className={`h-4 w-4 rounded-full transition-all duration-300 ${
                        isGreen ? 'bg-emerald-500 shadow-[0_0_12px_#10B981] animate-pulse scale-110' : 'bg-slate-700 opacity-40'
                      }`}
                    />
                    <span
                      className={`h-4 w-4 rounded-full transition-all duration-300 ${
                        !isGreen ? 'bg-rose-500 shadow-[0_0_12px_#EF4444] animate-pulse scale-110' : 'bg-slate-700 opacity-40'
                      }`}
                    />
                    <span className="text-[10px] font-black text-white px-1">
                      {isGreen ? `${j.greenTimeSec}s` : `${j.redTimeSec}s`}
                    </span>
                  </div>
                </div>

                {/* Telemetry Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 group-hover:bg-slate-100/70 transition-colors">
                    <p className="text-[9px] uppercase font-bold text-slate-400">Flow Rate</p>
                    <p className="text-xs font-black text-slate-900">{j.carsPerMin} / min</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 group-hover:bg-slate-100/70 transition-colors">
                    <p className="text-[9px] uppercase font-bold text-slate-400">Queue Length</p>
                    <p className="text-xs font-black text-slate-900">{j.queueLengthMeters}m</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 group-hover:bg-slate-100/70 transition-colors">
                    <p className="text-[9px] uppercase font-bold text-slate-400">Congestion</p>
                    <p
                      className={`text-xs font-black capitalize ${
                        j.congestionLevel === 'low'
                          ? 'text-emerald-700'
                          : j.congestionLevel === 'medium'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {j.congestionLevel}
                    </p>
                  </div>
                </div>

                {/* Emergency Signal Override Button */}
                <div className="pt-2 border-t border-slate-100 flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full text-xs font-bold py-2 text-rose-700 hover:bg-rose-50 hover:border-rose-300 border-rose-200 transition-all hover:scale-102"
                    onClick={() => handleEmergencyOverride(j)}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Emergency Green Override</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. EMERGENCY SIGNAL OVERRIDE MODAL */}
      {signalOverrideModal && (
        <Modal
          open={signalOverrideModal}
          onClose={() => setSignalOverrideModal(false)}
          title="🚨 Emergency Vehicle Priority Override"
        >
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 animate-bounce">
              <ShieldAlert className="h-7 w-7" />
            </div>

            <div>
              <h3 className="text-base font-black text-slate-950">
                Grant Green Light Priority at {selectedJunction?.name}?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                This will immediately hold the signal green for 60 seconds to allow ambulances, fire trucks, or police convoys to pass unhindered.
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={() => setSignalOverrideModal(false)}
              >
                Cancel
              </Button>

              <Button
                type="button"
                className="w-full bg-rose-600 hover:bg-rose-700 text-white"
                onClick={confirmEmergencyGreen}
              >
                Hold Green Light (60s)
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
