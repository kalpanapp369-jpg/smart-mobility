import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  ArrowRight,
  Compass,
  DollarSign,
  Flame,
  Info,
  Layers,
  MapPin,
  Navigation,
  Radio,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import TripMap from '@/components/TripMap';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function DriverHeatmapsPage() {
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [activeZone, setActiveZone] = useState(null);

  // Generate realistic surge hotspots for active city
  const hotspots = useMemo(() => {
    const surges = [2.4, 2.0, 1.8, 1.6, 1.4];
    return cityPlaces.slice(0, 5).map((place, idx) => {
      const surge = surges[idx % surges.length];
      const waitMins = 2 + (idx % 3);
      const estFares = Math.round(180 * surge);

      return {
        id: `zone-${idx + 1}`,
        name: place.label.split(',')[0],
        fullAddress: place.label,
        lat: place.lat,
        lng: place.lng,
        surgeMultiplier: `${surge}x Surge`,
        surgeValue: surge,
        demandLevel: surge >= 2.0 ? 'Extremely High Demand' : 'High Demand',
        avgWaitMins: `${waitMins} min wait`,
        estFarePerTrip: `₹${estFares}`,
        color: surge >= 2.0 ? '#EF4444' : '#F59E0B',
      };
    });
  }, [cityPlaces]);

  const mapPoints = useMemo(() => {
    return hotspots.map((z) => ({
      lat: z.lat,
      lng: z.lng,
      label: `${z.name} (${z.surgeMultiplier})`,
      kind: 'hotspot',
      color: z.color,
    }));
  }, [hotspots]);

  function handleNavigateZone(zone) {
    setActiveZone(zone.id);
    toast.success(`Routing to ${zone.name} High Surge Zone (${zone.surgeMultiplier})! Navigation engaged.`);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-100 text-rose-800">
              <Flame className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Passenger Demand & Surge Heatmaps
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time high-fare corridors, airport queues, and peak passenger hotspots across <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-2 text-xs font-bold text-rose-800 shadow-2xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
          </span>
          <span>Peak Surge Multipliers Active</span>
        </div>
      </div>

      {/* 2. SURGE HOTSPOTS & RADAR MAP (2-COLUMN GRID) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Hotspots List (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Flame className="h-4 w-4 text-rose-500" />
                Active High-Demand Zones
              </h2>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-lg border border-rose-200">
                Up to 2.4x Peak Fare
              </span>
            </div>

            <div className="space-y-3">
              {hotspots.map((zone) => {
                const isSelected = activeZone === zone.id;
                const isVeryHigh = zone.surgeValue >= 2.0;

                return (
                  <div
                    key={zone.id}
                    className={`rounded-3xl border p-5 transition-all duration-200 ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/40 shadow-md ring-2 ring-rose-500/20'
                        : 'border-slate-200/90 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-black text-slate-950">
                            {zone.name}
                          </h3>
                          <span className={`rounded-md px-2 py-0.5 text-[10px] font-black border ${
                            isVeryHigh
                              ? 'bg-rose-100 text-rose-800 border-rose-200'
                              : 'bg-amber-100 text-amber-800 border-amber-200'
                          }`}>
                            {zone.surgeMultiplier}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{zone.fullAddress}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-black text-emerald-700">~{zone.estFarePerTrip}</span>
                        <p className="text-[10px] text-slate-400 font-medium">avg fare/trip</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="flex items-center gap-1 font-bold text-slate-800">
                        <Users className="h-3.5 w-3.5 text-rose-500" />
                        {zone.demandLevel}
                      </span>
                      <span className="text-slate-500 font-semibold">{zone.avgWaitMins}</span>
                    </div>

                    <Button
                      type="button"
                      className="w-full mt-3 text-xs font-bold py-2"
                      onClick={() => handleNavigateZone(zone)}
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>{isSelected ? 'Navigating to Surge Zone ✓' : `Drive to ${zone.name} (${zone.surgeMultiplier})`}</span>
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Heatmap Box (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-rose-600 animate-pulse" />
                <h3 className="text-sm font-black text-slate-900">
                  Live Corridor Heatmap
                </h3>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {city.name} Grid
              </span>
            </div>

            <TripMap points={mapPoints} showLine={false} className="h-84 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
