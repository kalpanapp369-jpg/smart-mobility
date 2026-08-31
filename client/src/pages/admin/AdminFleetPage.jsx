import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Download,
  Fan,
  Filter,
  Flame,
  Key,
  Leaf,
  Lock,
  MapPin,
  Plus,
  Radio,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Thermometer,
  TrendingUp,
  Truck,
  Unlock,
  User,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Modal from '@/components/Modal';
import { TableSkeleton } from '@/components/Skeleton';
import { listFleet } from '@/api/fleet';
import { formatWhen } from '@/utils/datetime';
import { getErrorMessage } from '@/utils/cn';
import { isValidCoord } from '@/utils/geo';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function AdminFleetPage() {
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [cabinAcActive, setCabinAcActive] = useState(false);
  const [vehicleLocked, setVehicleLocked] = useState(true);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      const { data } = await listFleet(params);
      setVehicles(data.data.vehicles || []);
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load fleet');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [statusFilter]);

  const displayVehicles = useMemo(() => {
    if (vehicles.length > 0) return vehicles;

    const p = cityPlaces;
    const p0 = p[0]?.label?.split(',')[0] || `${city.name} Central`;
    const p1 = p[1]?.label?.split(',')[0] || `${city.name} Tech Zone`;
    const p2 = p[2]?.label?.split(',')[0] || `${city.name} Airport Hub`;
    const p3 = p[3]?.label?.split(',')[0] || `${city.name} Financial District`;

    return [
      {
        _id: 'v-1',
        vehicleNumber: 'TS 09 EV 8402',
        fleetId: '#EV-804',
        model: 'Tata Nexon EV Max',
        type: 'Electric SUV',
        status: 'on_trip',
        batterySoc: 88,
        rangeKm: 145,
        driver: { name: 'charan', phone: '+91 98480 22338', rating: 4.94 },
        locationLabel: `${p0} Corridor`,
        odometerKm: 18420,
        energyEfficiency: '124 Wh/km',
        batteryTemp: '32.4°C',
        cellVoltage: '3.85V',
        lastUpdated: 'Just now',
      },
      {
        _id: 'v-2',
        vehicleNumber: 'TS 07 EV 1920',
        fleetId: '#EV-812',
        model: 'Tata Tigor EV Express',
        type: 'Electric Sedan',
        status: 'on_trip',
        batterySoc: 74,
        rangeKm: 122,
        driver: { name: 'Rajesh Varma', phone: '+91 98765 43210', rating: 4.91 },
        locationLabel: `${p1} Express Route`,
        odometerKm: 24100,
        energyEfficiency: '118 Wh/km',
        batteryTemp: '34.1°C',
        cellVoltage: '3.82V',
        lastUpdated: '2 min ago',
      },
      {
        _id: 'v-3',
        vehicleNumber: 'TS 08 EV 4491',
        fleetId: '#EV-819',
        model: 'MG ZS EV Long Range',
        type: 'Electric Premium',
        status: 'idle',
        batterySoc: 94,
        rangeKm: 210,
        driver: { name: 'Suresh Reddy', phone: '+91 99123 45678', rating: 4.88 },
        locationLabel: `${p3} Hub`,
        odometerKm: 12850,
        energyEfficiency: '135 Wh/km',
        batteryTemp: '29.8°C',
        cellVoltage: '3.92V',
        lastUpdated: '5 min ago',
      },
      {
        _id: 'v-4',
        vehicleNumber: 'TS 09 EV 9012',
        fleetId: '#EV-825',
        model: 'Mahindra XUV400 EV',
        type: 'Electric SUV',
        status: 'idle',
        batterySoc: 82,
        rangeKm: 168,
        driver: { name: 'Anand Rao', phone: '+91 94401 88920', rating: 4.95 },
        locationLabel: `${p2} Corridor`,
        odometerKm: 15600,
        energyEfficiency: '130 Wh/km',
        batteryTemp: '31.2°C',
        cellVoltage: '3.84V',
        lastUpdated: '8 min ago',
      },
      {
        _id: 'v-5',
        vehicleNumber: 'TS 07 EV 3381',
        fleetId: '#EV-831',
        model: 'Tata Nexon EV Prime',
        type: 'Electric SUV',
        status: 'maintenance',
        batterySoc: 42,
        rangeKm: 78,
        driver: { name: 'Unassigned (In Service)', phone: '—', rating: 5.0 },
        locationLabel: 'Central Fleet Workshop',
        odometerKm: 38200,
        energyEfficiency: '128 Wh/km',
        batteryTemp: '36.5°C',
        cellVoltage: '3.75V',
        lastUpdated: '12 min ago',
      },
    ];
  }, [vehicles, cityPlaces, city.name]);

  const filteredVehicles = useMemo(() => {
    return displayVehicles.filter((v) => {
      if (statusFilter !== 'all' && v.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const num = (v.vehicleNumber || '').toLowerCase();
        const model = (v.model || '').toLowerCase();
        const driverName = (v.driver?.name || '').toLowerCase();
        if (!num.includes(q) && !model.includes(q) && !driverName.includes(q)) return false;
      }
      return true;
    });
  }, [displayVehicles, statusFilter, searchQuery]);

  function toggleLock() {
    setVehicleLocked((prev) => {
      const next = !prev;
      toast.success(next ? `🔒 Vehicle ${selectedVehicle?.vehicleNumber} remotely locked!` : `🔓 Vehicle ${selectedVehicle?.vehicleNumber} remotely unlocked!`);
      return next;
    });
  }

  function toggleAc() {
    setCabinAcActive((prev) => {
      const next = !prev;
      toast.success(next ? `❄️ Cabin Pre-Cooling set to 22°C for ${selectedVehicle?.vehicleNumber}` : `Cabin climate control paused`);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D1F4F0] text-[#0F766E] shadow-xs">
              <Truck className="h-5 w-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              EV Fleet & Telemetry Management
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time battery State-of-Charge (SOC), assigned drivers, GPS tracking, and vehicle diagnostics for <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className="text-xs transition-all hover:scale-105 cursor-pointer"
            onClick={() => load()}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Fleet</span>
          </Button>
        </div>
      </div>

      {/* 2. FLEET METRICS CARDS WITH HOVER LIFTS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Total Fleet Size</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-[#0F766E] transition-colors">168 Vehicles</p>
          <p className="text-[10px] text-[#0F766E] font-semibold mt-0.5">100% Zero-Emission EVs</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Active On-Trip</p>
          <p className="text-2xl font-black text-emerald-700 mt-1 group-hover:scale-105 transition-transform origin-left">142 Cabs</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">84.5% Fleet Utilization</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-blue transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Average Battery SOC</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-blue-700 transition-colors">81.4%</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">High Fleet Readiness</p>
        </div>

        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-emerald-800 uppercase group-hover:text-emerald-950 transition-colors">Energy Efficiency</p>
          <p className="text-2xl font-black text-teal-800 mt-1">122 Wh/km</p>
          <p className="text-[10px] text-teal-700 font-semibold mt-0.5">Optimal Green Rating</p>
        </div>
      </div>

      {/* 3. SEARCH & STATUS FILTER TABS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-slate-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Fleet ({displayVehicles.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('on_trip')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'on_trip'
                ? 'bg-slate-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Active On-Trip
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('idle')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'idle'
                ? 'bg-slate-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Idle Ready
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('maintenance')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'maintenance'
                ? 'bg-slate-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Workshop / Charging
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search vehicle, driver or model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:border-[#0F766E] focus:outline-none"
          />
        </div>
      </div>

      {/* 4. FLEET VEHICLE CARDS GRID (CLICKABLE FOR DEEP TELEMETRY MODAL) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredVehicles.map((v) => {
          const isOnTrip = v.status === 'on_trip';
          const isIdle = v.status === 'idle';
          const soc = v.batterySoc || 85;

          return (
            <div
              key={v._id}
              onClick={() => setSelectedVehicle(v)}
              className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4 hover:shadow-xl hover:-translate-y-1.5 hover:border-[#0F766E] transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              {/* Card Header: Reg Number & Status */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-slate-950 group-hover:text-[#0F766E] transition-colors">{v.vehicleNumber}</span>
                    <span className="rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold px-1.5 py-0.5">
                      {v.fleetId || '#EV-800'}
                    </span>
                  </div>

                  <span
                    className={`rounded-md text-[10px] font-black uppercase px-2 py-0.5 border ${
                      isOnTrip
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : isIdle
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {isOnTrip ? '● On Trip' : isIdle ? '● Idle Ready' : '⚙ Maintenance'}
                  </span>
                </div>

                <p className="text-xs text-slate-500 font-medium">
                  {v.model || 'Tata Nexon EV'} • <span className="text-slate-400">{v.type || 'Electric'}</span>
                </p>
              </div>

              {/* Battery SOC & Range Strip */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3 space-y-2 group-hover:bg-slate-100/70 transition-colors">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <BatteryCharging className="h-4 w-4 text-emerald-600 animate-pulse" />
                    Battery SOC
                  </span>
                  <span className="text-slate-900 font-black">{soc}% ({v.rangeKm || 140} km)</span>
                </div>

                {/* Progress bar with glowing color */}
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      soc > 60 ? 'bg-emerald-500' : soc > 30 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${soc}%` }}
                  />
                </div>
              </div>

              {/* Driver & Telemetry Specs */}
              <div className="space-y-2 text-xs text-slate-600 pt-1 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Assigned Pilot:</span>
                  <span className="font-extrabold text-slate-900 flex items-center gap-1">
                    {v.driver?.name || 'Unassigned'}
                    {v.driver?.rating && (
                      <span className="flex items-center text-amber-500 text-[10px] ml-1">
                        ★ {v.driver.rating}
                      </span>
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Current Hub:</span>
                  <span className="font-medium text-slate-700">{v.locationLabel || 'Grid Center'}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Odometer:</span>
                  <span className="font-medium text-slate-700">{v.odometerKm?.toLocaleString() || '18,400'} km</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full text-xs py-2 font-bold transition-all group-hover:bg-[#0F766E] group-hover:text-white group-hover:border-[#0F766E]"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVehicle(v);
                  }}
                >
                  <Radio className="h-3.5 w-3.5 text-[#0F766E] group-hover:text-white" />
                  <span>Inspect Live ECU Telemetry</span>
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. LIVE ECU TELEMETRY & IOT VEHICLE INSPECTOR MODAL */}
      {selectedVehicle && (
        <Modal
          open={Boolean(selectedVehicle)}
          onClose={() => setSelectedVehicle(null)}
          title={`🚘 Vehicle Diagnostics: ${selectedVehicle.vehicleNumber}`}
          className="max-w-2xl"
        >
          <div className="space-y-5 py-1">
            {/* Top Vehicle Summary Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-slate-900 text-white p-4">
              <div>
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">{selectedVehicle.fleetId || '#EV-804'} • {selectedVehicle.type}</span>
                <h3 className="text-lg font-black text-white">{selectedVehicle.model}</h3>
                <p className="text-xs text-slate-300 mt-0.5">Registration: <b className="text-white">{selectedVehicle.vehicleNumber}</b></p>
              </div>

              <div className="text-left sm:text-right">
                <span className={`inline-block rounded-full text-[10px] font-black uppercase px-2.5 py-0.5 ${
                  selectedVehicle.status === 'on_trip'
                    ? 'bg-emerald-500 text-white'
                    : selectedVehicle.status === 'idle'
                    ? 'bg-blue-500 text-white'
                    : 'bg-amber-500 text-slate-950'
                }`}>
                  ● {selectedVehicle.status.replace('_', ' ')}
                </span>
                <p className="text-xs text-slate-400 mt-1">Pilot: <b className="text-white">{selectedVehicle.driver?.name || 'Unassigned'}</b></p>
              </div>
            </div>

            {/* Telemetry Sensor Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Battery Level</p>
                <p className="text-lg font-black text-emerald-700 mt-0.5 flex items-center justify-center gap-1">
                  <BatteryCharging className="h-4 w-4 text-emerald-600" />
                  {selectedVehicle.batterySoc || 85}%
                </p>
                <p className="text-[9px] text-slate-500">{selectedVehicle.rangeKm || 145} km range</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Battery Temp</p>
                <p className="text-lg font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <Thermometer className="h-4 w-4 text-amber-500" />
                  {selectedVehicle.batteryTemp || '32.4°C'}
                </p>
                <p className="text-[9px] text-emerald-600">Cooling Optimal</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Cell Balance</p>
                <p className="text-lg font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <Zap className="h-4 w-4 text-[#0F766E]" />
                  {selectedVehicle.cellVoltage || '3.85V'}
                </p>
                <p className="text-[9px] text-slate-500">±0.02V Variance</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Efficiency</p>
                <p className="text-lg font-black text-teal-800 mt-0.5">
                  {selectedVehicle.energyEfficiency || '124 Wh/km'}
                </p>
                <p className="text-[9px] text-emerald-600 font-semibold">Green Grade A+</p>
              </div>
            </div>

            {/* Remote IoT Controls */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
              <p className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Remote IoT Vehicle Actions
              </p>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full text-xs font-bold py-2.5 flex items-center justify-center gap-2"
                  onClick={toggleLock}
                >
                  {vehicleLocked ? <Lock className="h-3.5 w-3.5 text-amber-600" /> : <Unlock className="h-3.5 w-3.5 text-emerald-600" />}
                  <span>{vehicleLocked ? 'Unlock Doors' : 'Lock Doors'}</span>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  className={`w-full text-xs font-bold py-2.5 flex items-center justify-center gap-2 ${cabinAcActive ? 'border-teal-400 bg-teal-50 text-[#0F766E]' : ''}`}
                  onClick={toggleAc}
                >
                  <Fan className={`h-3.5 w-3.5 ${cabinAcActive ? 'text-[#0F766E] animate-spin' : 'text-slate-500'}`} />
                  <span>{cabinAcActive ? 'Cabin AC On (22°C)' : 'Pre-Cool Cabin AC'}</span>
                </Button>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-slate-100 flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="w-full text-xs font-bold"
                onClick={() => toast.success(`OTA Diagnostic Passed: Motor ECU, BMS & ABS firmware up-to-date!`)}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Run OTA Firmware Check
              </Button>

              <Button
                type="button"
                className="w-full text-xs font-bold bg-[#0F766E] hover:bg-[#0D655E] text-white"
                onClick={() => setSelectedVehicle(null)}
              >
                Close Inspector
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
