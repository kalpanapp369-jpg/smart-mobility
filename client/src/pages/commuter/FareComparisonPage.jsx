import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpDown,
  Bike,
  Bot,
  Bus,
  Car,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  DollarSign,
  Filter,
  Flame,
  Info,
  Leaf,
  Moon,
  Navigation,
  Radio,
  Sliders,
  Sparkles,
  Sun,
  TrainFront,
  TrendingDown,
  TrendingUp,
  Umbrella,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';
import { getPlacesForCity } from '@/constants/places';

export default function FareComparisonPage() {
  const { city } = useCity();
  const navigate = useNavigate();

  const cityLandmarks = getPlacesForCity(city.id);

  const [originPlace, setOriginPlace] = useState(cityLandmarks[0]?.label || city.defaultOrigin);
  const [destPlace, setDestPlace] = useState(cityLandmarks[1]?.label || city.defaultDestination);
  const [distanceKm, setDistanceKm] = useState(14);
  const [surgeCondition, setSurgeCondition] = useState('peak'); // 'normal' | 'peak' | 'rain' | 'night'
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'fastest' | 'cheapest' | 'eco'

  const surgeScenarios = {
    normal: {
      mult: 1.0,
      cabSurge: 1.0,
      label: 'Clear Off-Peak (1.0x)',
      icon: Sun,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    peak: {
      mult: 1.25,
      cabSurge: 1.3,
      label: 'Peak Rush Hour (1.3x Surge)',
      icon: Activity,
      color: 'text-orange-600 bg-orange-50 border-orange-200',
    },
    rain: {
      mult: 1.55,
      cabSurge: 1.6,
      label: 'Monsoon Rain Jam (1.6x Surge)',
      icon: Umbrella,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    night: {
      mult: 1.0,
      cabSurge: 1.2,
      label: 'Night Shift Travel (1.2x)',
      icon: Moon,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
  };

  const activeSurge = surgeScenarios[surgeCondition];
  const rates = city.fareRates;

  // Calculate dynamic stats for all 5 modes
  const rawModes = useMemo(() => {
    const roadDelay = activeSurge.mult;
    const cabPriceMult = activeSurge.cabSurge;

    return [
      {
        id: 'metro',
        name: `${city.name} Metro Rail`,
        subtitle: 'Zero traffic delay on grade-separated track',
        icon: TrainFront,
        badge: 'Best Time & Value',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        price: Math.round(rates.metro.baseFare + distanceKm * rates.metro.perKm),
        durationMins: Math.round((distanceKm / rates.metro.speedKmh) * 60 + 4), // 4 mins platform wait
        co2Kg: Number(((distanceKm * rates.metro.co2PerKm) / 1000).toFixed(2)),
        trafficImmunity: '100% Traffic Immune',
        frequency: 'Every 3-5 mins',
        color: 'border-emerald-500 bg-emerald-50/20',
        accentColor: 'text-emerald-700 bg-emerald-100',
        surgeEffect: 'No Price Surge Ever',
        isEco: true,
        recommended: true,
      },
      {
        id: 'evBike',
        name: 'EV Bike Taxi / Rental',
        subtitle: 'Zip through traffic jams & zero direct emissions',
        icon: Zap,
        badge: 'Lowest Price',
        badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
        price: Math.round(rates.evBike.baseFare + distanceKm * rates.evBike.perKm),
        durationMins: Math.round((distanceKm / rates.evBike.speedKmh) * 60 * (1 + (roadDelay - 1) * 0.35)),
        co2Kg: Number(((distanceKm * rates.evBike.co2PerKm) / 1000).toFixed(2)),
        trafficImmunity: 'High Agility (Lane Filtering)',
        frequency: '2-3 min pickup',
        color: 'border-teal-500 bg-teal-50/20',
        accentColor: 'text-[#0F766E] bg-[#D1F4F0]',
        surgeEffect: 'Fixed Green Rates',
        isEco: true,
        recommended: false,
      },
      {
        id: 'cab',
        name: 'Electric / AC Cab',
        subtitle: 'Doorstep AC ride with luggage trunk',
        icon: Car,
        badge: 'Max Comfort',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
        price: Math.round((rates.cab.baseFare + distanceKm * rates.cab.perKm) * cabPriceMult),
        durationMins: Math.round((distanceKm / rates.cab.speedKmh) * 60 * roadDelay),
        co2Kg: Number(((distanceKm * rates.cab.co2PerKm) / 1000).toFixed(2)),
        trafficImmunity: 'High Congestion Sensitivity',
        frequency: '4-7 min pickup',
        color: 'border-blue-500 bg-blue-50/20',
        accentColor: 'text-blue-700 bg-blue-100',
        surgeEffect: cabPriceMult > 1.0 ? `${cabPriceMult}x Surge Applied` : 'Standard Fare',
        isEco: false,
        recommended: false,
      },
      {
        id: 'auto',
        name: 'City Auto-Rickshaw',
        subtitle: 'Quick street hail point-to-point ride',
        icon: Compass,
        badge: 'Quick Street Hail',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
        price: Math.round(rates.auto.baseFare + distanceKm * rates.auto.perKm),
        durationMins: Math.round((distanceKm / rates.auto.speedKmh) * 60 * (1 + (roadDelay - 1) * 0.65)),
        co2Kg: Number(((distanceKm * rates.auto.co2PerKm) / 1000).toFixed(2)),
        trafficImmunity: 'Moderate Bottleneck Delay',
        frequency: 'Immediate street hail',
        color: 'border-amber-500 bg-amber-50/20',
        accentColor: 'text-amber-700 bg-amber-100',
        surgeEffect: 'Regulated Meter Fare',
        isEco: false,
        recommended: false,
      },
      {
        id: 'bus',
        name: 'City e-Bus Express',
        subtitle: 'High capacity green electric public transit',
        icon: Bus,
        badge: 'Most Affordable',
        badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        price: Math.round(rates.bus.baseFare + distanceKm * rates.bus.perKm),
        durationMins: Math.round((distanceKm / rates.bus.speedKmh) * 60 * roadDelay + 6),
        co2Kg: Number(((distanceKm * rates.bus.co2PerKm) / 1000).toFixed(2)),
        trafficImmunity: 'Uses Bus Priority Corridors',
        frequency: 'Scheduled every 8-12 mins',
        color: 'border-indigo-500 bg-indigo-50/20',
        accentColor: 'text-indigo-700 bg-indigo-100',
        surgeEffect: 'Fixed Public Fare',
        isEco: true,
        recommended: false,
      },
    ];
  }, [rates, distanceKm, activeSurge, city.name]);

  // Filter modes based on active filter tab
  const modes = useMemo(() => {
    return rawModes.filter((m) => {
      if (filterMode === 'fastest') return m.durationMins <= 35;
      if (filterMode === 'cheapest') return m.price <= 70;
      if (filterMode === 'eco') return m.isEco;
      return true;
    });
  }, [rawModes, filterMode]);

  const cheapestMode = useMemo(() => [...rawModes].sort((a, b) => a.price - b.price)[0], [rawModes]);
  const fastestMode = useMemo(() => [...rawModes].sort((a, b) => a.durationMins - b.durationMins)[0], [rawModes]);
  const highestFare = useMemo(() => Math.max(...rawModes.map((m) => m.price)), [rawModes]);
  const highestTime = useMemo(() => Math.max(...rawModes.map((m) => m.durationMins)), [rawModes]);

  // Potential savings vs Cab
  const cabPrice = rawModes.find((m) => m.id === 'cab')?.price || 200;
  const metroPrice = rawModes.find((m) => m.id === 'metro')?.price || 40;
  const maxSavings = Math.max(0, cabPrice - metroPrice);

  function handleSelectMode(mode) {
    toast.success(`Selected ${mode.name} (₹${mode.price}, ${mode.durationMins} min)! Transferring to Plan Trip.`);
    navigate(ROUTES.COMMUTER_PLAN);
  }

  function swapLandmarks() {
    const temp = originPlace;
    setOriginPlace(destPlace);
    setDestPlace(temp);
    toast.success('Origin and Destination swapped!');
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER & TELEMETRY */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#92400E]">
              <Coins className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Multi-Modal Fare & Time Matrix
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time price comparison, congestion delay analysis, and carbon offsets for <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-2xl bg-white border border-slate-200/90 px-4 py-2 shadow-2xs text-xs font-bold text-slate-800">
            <span className="h-2 w-2 rounded-full bg-[#0F766E] animate-pulse" />
            <span>📍 {city.name} Smart Grid Rates Active</span>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME SAVINGS TICKER STRIP */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Max Commute Savings
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-emerald-950">₹{maxSavings} Saved</span>
            <span className="text-xs font-bold text-emerald-700">vs Solo Cab</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Switching to Metro or EV saves up to 75% on fares</p>
        </div>

        <div className="rounded-3xl border border-[#0F766E]/30 bg-gradient-to-br from-[#D1F4F0]/40 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#0F766E]" />
            Traffic Immunity Score
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-slate-950">0 min Delay</span>
            <span className="text-xs font-bold text-[#0F766E]">via Metro Rail</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Grade-separated rail bypasses 100% of road bottlenecks</p>
        </div>

        <div className="rounded-3xl border border-blue-200/90 bg-gradient-to-br from-blue-50/60 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-black uppercase tracking-wider text-blue-800 flex items-center gap-1.5">
            <Leaf className="h-3.5 w-3.5 text-blue-600" />
            Carbon Offset Potential
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-slate-950">1.48 kg CO₂</span>
            <span className="text-xs font-bold text-blue-700">Reduction</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Earns +25 Eco-Credits on your commuter profile</p>
        </div>
      </div>

      {/* 3. INTERACTIVE SIMULATOR CARD */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5">
        
        {/* Origin / Destination Quick Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#0F766E]" />
            <h2 className="text-sm font-extrabold text-slate-900">
              Interactive Route & Surge Simulator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Active Route:</span>
            <span className="font-extrabold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
              {originPlace.split(',')[0]} → {destPlace.split(',')[0]}
            </span>
            <button
              type="button"
              onClick={swapLandmarks}
              className="p-1 rounded-lg hover:bg-slate-100 text-[#0F766E] transition-all"
              title="Swap"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Distance Range Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Trip Distance Range:</span>
            <span className="text-slate-950 text-sm font-black bg-[#D1F4F0] text-[#0F766E] px-3 py-0.5 rounded-lg">
              {distanceKm} Kilometers
            </span>
          </div>
          <input
            type="range"
            min="2"
            max="50"
            step="1"
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
            className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0F766E]"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-bold">
            <span>2 km (Local Hop)</span>
            <span>15 km (Core City Arterial)</span>
            <span>30 km (Suburban Corridor)</span>
            <span>50 km (Airport Express)</span>
          </div>
        </div>

        {/* 4 Surge Scenarios Grid */}
        <div className="space-y-2 pt-2">
          <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-[#0F766E]" />
            Live Surge & Weather Condition:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {Object.entries(surgeScenarios).map(([key, item]) => {
              const Icon = item.icon;
              const isSelected = surgeCondition === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSurgeCondition(key)}
                  className={`rounded-2xl p-3 text-left border transition-all ${
                    isSelected
                      ? 'border-[#0F766E] bg-[#D1F4F0]/40 shadow-sm shadow-[#0F766E]/15 scale-102 font-bold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <Icon className={`h-4 w-4 mb-1.5 ${isSelected ? 'text-[#0F766E]' : 'text-slate-400'}`} />
                  <p className="text-xs font-black text-slate-900">{item.label.split('(')[0]}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{item.label.split('(')[1]?.replace(')', '') || 'Normal'}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Mode Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-700">Filter By Category:</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                filterMode === 'all'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All 5 Modes
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('fastest')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                filterMode === 'fastest'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ⚡ Fastest ETA
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('cheapest')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                filterMode === 'cheapest'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              💰 Cheapest (Under ₹70)
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('eco')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                filterMode === 'eco'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              🌱 100% Eco Green
            </button>
          </div>
        </div>
      </div>

      {/* 4. VISUAL 2D COST VS TIME COMPARISON SPECTRUM */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#0F766E]" />
            <h3 className="text-sm font-black text-slate-900">
              Visual Fare vs Travel Duration Spectrum
            </h3>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
            ★ Sweet Spot: Low Cost + Low Travel Time
          </span>
        </div>

        {/* Bar Spectrum Comparison */}
        <div className="space-y-3 pt-1">
          {rawModes.map((mode) => {
            const costPct = Math.min(100, Math.round((mode.price / (highestFare || 1)) * 100));
            const timePct = Math.min(100, Math.round((mode.durationMins / (highestTime || 1)) * 100));
            const Icon = mode.icon;

            return (
              <div key={mode.id} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-xl ${mode.accentColor} font-bold`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-extrabold text-slate-900">{mode.name}</span>
                    {mode.recommended && (
                      <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200">
                        AI Recommended
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 font-black text-slate-950">
                    <span>₹{mode.price}</span>
                    <span className="text-slate-300">•</span>
                    <span>{mode.durationMins} min</span>
                  </div>
                </div>

                {/* Dual Progress Bars: Top (Cost), Bottom (Time) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-500 font-bold">
                  <div>
                    <div className="flex justify-between mb-0.5">
                      <span>Fare Relative Scale</span>
                      <span>₹{mode.price}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200/80 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F766E] rounded-full transition-all duration-500"
                        style={{ width: `${costPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-0.5">
                      <span>Travel Duration Scale</span>
                      <span>{mode.durationMins} min</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200/80 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all duration-500"
                        style={{ width: `${timePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. MULTI-MODAL COMPARISON CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isCheapest = mode.id === cheapestMode.id;
          const isFastest = mode.id === fastestMode.id;

          return (
            <div
              key={mode.id}
              className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(15,118,110,0.12)] hover:border-[#0F766E]/40 flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${mode.accentColor} font-bold shadow-2xs group-hover:scale-110 transition-transform`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-lg px-2.5 py-0.5 text-[10px] font-extrabold border ${mode.badgeColor}`}>
                    {mode.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-black text-slate-900 group-hover:text-[#0F766E] transition-colors">
                  {mode.name}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                  {mode.subtitle}
                </p>

                {/* Big Price & Time Metrics */}
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-3 border border-slate-100">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-slate-400">Total Fare</p>
                    <p className="text-2xl font-black text-slate-950 mt-0.5">
                      ₹{mode.price}
                    </p>
                    {isCheapest && (
                      <span className="text-[10px] font-bold text-emerald-700">★ Lowest Cost</span>
                    )}
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase text-slate-400">Duration</p>
                    <p className="text-2xl font-black text-slate-950 mt-0.5">
                      {mode.durationMins} <span className="text-xs font-bold text-slate-500">min</span>
                    </p>
                    {isFastest && (
                      <span className="text-[10px] font-bold text-emerald-700">⚡ Fastest ETA</span>
                    )}
                  </div>
                </div>

                {/* Details List */}
                <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Traffic Immunity:</span>
                    <span className="font-bold text-slate-800">{mode.trafficImmunity}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Frequency / Wait:</span>
                    <span className="font-semibold text-slate-700">{mode.frequency}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Surge Status:</span>
                    <span className="font-bold text-slate-800">{mode.surgeEffect}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Carbon Footprint:</span>
                    <span className="font-bold text-emerald-700">🌱 {mode.co2Kg} kg CO₂</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => handleSelectMode(mode)}
                className="mt-5 w-full rounded-2xl bg-slate-900 hover:bg-[#0F766E] text-white py-2.5 text-xs font-bold transition-all duration-200 hover:shadow-md hover:scale-102 active:scale-95 flex items-center justify-center gap-1.5"
              >
                <span>Select & Plan Route</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
