import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Flame,
  Info,
  Layers,
  MapPin,
  Navigation,
  Radio,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import TripMap from '@/components/TripMap';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function DriverChargingPage() {
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [batteryLevel] = useState(88); // 88% SOC
  const [reservedHub, setReservedHub] = useState(null);

  // Generate realistic EV charging stations for the active city
  const chargingStations = useMemo(() => {
    const brands = ['Tata Power EZ Charge', 'Ather Grid Fast DC', 'Jio-bp Pulse Hub', 'ChargeGrid Express', 'Zeon Fast DC'];
    return cityPlaces.slice(0, 5).map((place, idx) => {
      const brand = brands[idx % brands.length];
      const plugsTotal = 4 + (idx % 3) * 2;
      const plugsFree = Math.max(1, plugsTotal - (idx % 3) - 1);
      const powerKw = idx % 2 === 0 ? 60 : 120;
      const ratePerKwh = 14 + (idx % 4);

      return {
        id: `hub-${idx + 1}`,
        name: `${brand} - ${place.label.split(',')[0]}`,
        location: place.label,
        lat: place.lat,
        lng: place.lng,
        powerKw: `${powerKw} kW DC Fast`,
        plugsTotal,
        plugsFree,
        ratePerKwh: `₹${ratePerKwh}/kWh`,
        distanceKm: (2.4 + idx * 3.1).toFixed(1),
        connectors: ['CCS2 Fast', 'Type 2 AC', 'GB/T'],
        status: plugsFree > 0 ? 'available' : 'busy',
      };
    });
  }, [cityPlaces]);

  const filteredStations = useMemo(() => {
    return chargingStations.filter((stn) => {
      const matchSearch = stn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stn.location.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchSearch) return false;
      if (filterType === 'available') return stn.plugsFree > 0;
      if (filterType === 'fast') return parseInt(stn.powerKw) >= 60;
      return true;
    });
  }, [chargingStations, searchQuery, filterType]);

  const mapPoints = useMemo(() => {
    return filteredStations.map((stn) => ({
      lat: stn.lat,
      lng: stn.lng,
      label: stn.name,
      kind: 'charging',
      color: '#0F766E',
    }));
  }, [filteredStations]);

  function handleReserve(hub) {
    setReservedHub(hub.id);
    toast.success(`Reserved Plug #2 at ${hub.name}! Slot held for 20 mins. Navigating...`);
  }

  const estimatedRangeKm = Math.round((batteryLevel / 100) * 165);

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER & BATTERY TELEMETRY */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <BatteryCharging className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              EV Fleet Smart Charging Finder
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time high-speed DC fast chargers, live plug availability, and slot reservation in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-white border border-slate-200/90 px-4 py-2 shadow-2xs text-xs font-bold text-slate-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>📍 {city.name} EV Grid Synced</span>
        </div>
      </div>

      {/* 2. VEHICLE BATTERY & RANGE COCKPIT STRIP */}
      <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-850 text-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        <div className="relative z-10 grid gap-4 sm:grid-cols-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Current Battery SOC</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-400">{batteryLevel}%</span>
              <span className="text-xs text-slate-300 font-semibold">Healthy Pack</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${batteryLevel}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Estimated Range</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">{estimatedRangeKm} km</span>
            </div>
            <p className="text-[10px] text-emerald-400 font-semibold">Enough for ~5 city dispatches</p>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Fast Charging Time</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">18 min</span>
              <span className="text-xs text-slate-300 font-semibold">to 100%</span>
            </div>
            <p className="text-[10px] text-slate-400">At 60 kW+ DC Fast Charger</p>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Fleet Energy Tariff</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#0F766E]">₹14</span>
              <span className="text-xs text-slate-300 font-semibold">/ kWh</span>
            </div>
            <p className="text-[10px] text-emerald-400 font-semibold">Corporate Partner Subsidy Active</p>
          </div>
        </div>
      </div>

      {/* 3. CHARGING HUBS RADAR & LIST (2-COLUMN GRID) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Stations List (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            
            {/* Search & Filter Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
                <h2 className="text-sm font-black text-slate-900">
                  Nearby Fast Charging Hubs
                </h2>
              </div>

              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by location or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filterType === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Chargers ({chargingStations.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterType('available')}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filterType === 'available'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ⚡ Plugs Available Now
              </button>
              <button
                type="button"
                onClick={() => setFilterType('fast')}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filterType === 'fast'
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                🚀 Ultra-Fast (60kW+)
              </button>
            </div>

            {/* Stations List */}
            <div className="space-y-3 pt-1">
              {filteredStations.map((hub) => {
                const isReserved = reservedHub === hub.id;
                return (
                  <div
                    key={hub.id}
                    className={`rounded-2xl border p-4 transition-all duration-200 ${
                      isReserved
                        ? 'border-[#0F766E] bg-[#D1F4F0]/30 shadow-md ring-2 ring-[#0F766E]/20'
                        : 'border-slate-200/90 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs sm:text-sm font-black text-slate-950">
                            {hub.name}
                          </h3>
                          <span className="rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-black border border-emerald-200">
                            {hub.powerKw}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{hub.location}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-black text-slate-950">{hub.distanceKm} km</span>
                        <p className="text-[10px] text-slate-400 font-medium">away</p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-xs border border-slate-100">
                      <div>
                        <p className="text-[9px] uppercase font-bold text-slate-400">Available Plugs</p>
                        <p className="text-xs font-black text-emerald-700 mt-0.5">{hub.plugsFree} / {hub.plugsTotal} Free</p>
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-bold text-slate-400">Energy Tariff</p>
                        <p className="text-xs font-black text-slate-900 mt-0.5">{hub.ratePerKwh}</p>
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-bold text-slate-400">Connector</p>
                        <p className="text-xs font-black text-slate-900 mt-0.5">CCS2 / Type 2</p>
                      </div>
                    </div>

                    <div className="mt-3 flex gap-2">
                      <Button
                        type="button"
                        className="w-full text-xs font-bold py-2"
                        onClick={() => handleReserve(hub)}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        <span>{isReserved ? 'Plug Reserved ✓ Navigate Now' : 'Reserve Plug & Navigate'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Charging Stations Map (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <BatteryCharging className="h-4 w-4 text-emerald-600" />
                <h3 className="text-sm font-black text-slate-900">
                  Live EV Hubs Map
                </h3>
              </div>
              <span className="text-[11px] font-bold text-[#0F766E] bg-[#D1F4F0] px-2.5 py-0.5 rounded-lg">
                {city.name} Network
              </span>
            </div>

            <TripMap points={mapPoints} showLine={false} className="h-80 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
