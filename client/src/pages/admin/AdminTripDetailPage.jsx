import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Flame,
  Globe2,
  Leaf,
  MapPin,
  MapPinned,
  Navigation,
  Phone,
  Power,
  Radio,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Truck,
  User,
  UserCheck,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import TripMap from '@/components/TripMap';
import { DetailSkeleton } from '@/components/Skeleton';
import { getTrip, updateTripStatus, assignDriver } from '@/api/trips';
import { listDrivers } from '@/api/users';
import { ROUTES } from '@/constants/routes';
import { formatWhen } from '@/utils/datetime';
import { getErrorMessage } from '@/utils/cn';
import { isValidCoord, tripRoutePoints } from '@/utils/geo';
import { useCity } from '@/context/CityContext';

const STATUSES = [
  { value: 'planned', label: 'Planned / Open' },
  { value: 'in_progress', label: 'In Progress (Active)' },
  { value: 'completed', label: 'Completed (Settled)' },
  { value: 'delayed', label: 'Delayed (Traffic)' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminTripDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { city } = useCity();

  const [trip, setTrip] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('planned');
  const [selectedDriver, setSelectedDriver] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingDriver, setSavingDriver] = useState(false);

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [{ data: tripData }, { data: driversData }] = await Promise.all([
        getTrip(id),
        listDrivers(),
      ]);
      const loadedTrip = tripData.data.trip;
      setTrip(loadedTrip);
      setStatus(loadedTrip.status);
      setSelectedDriver(loadedTrip.assignedDriver?._id || loadedTrip.assignedDriver?.id || '');
      setDrivers(driversData.data.drivers || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load mission details'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id]);

  const mapPoints = useMemo(() => {
    if (!trip) return [];
    const points = tripRoutePoints(trip);
    if (isValidCoord(trip.assignedDriver?.currentLocation?.lat, trip.assignedDriver?.currentLocation?.lng)) {
      points.push({
        ...trip.assignedDriver.currentLocation,
        kind: 'driver',
        label: `Pilot: ${trip.assignedDriver.name || 'EV-Cab'}`,
        color: '#0F766E',
        size: 20,
      });
    }
    return points;
  }, [trip]);

  async function handleStatusOverride() {
    setSavingStatus(true);
    try {
      const { data } = await updateTripStatus(trip._id, { status });
      setTrip(data.data.trip);
      toast.success(`Mission status updated to "${status.replace('_', ' ')}"!`);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update status'));
    } finally {
      setSavingStatus(false);
    }
  }

  async function handleDriverReassign() {
    if (!selectedDriver) {
      toast.error('Select a driver first');
      return;
    }
    setSavingDriver(true);
    try {
      const { data } = await assignDriver(trip._id, selectedDriver);
      setTrip(data.data.trip);
      toast.success('Pilot reassigned successfully!');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not reassign pilot'));
    } finally {
      setSavingDriver(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans">
        <DetailSkeleton />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="mx-auto max-w-7xl py-12 text-center space-y-4">
        <p className="text-sm font-bold text-rose-600">{error || 'Mission not found'}</p>
        <Button variant="secondary" onClick={() => navigate(ROUTES.ADMIN_TRIPS)}>
          Back to Trip Missions
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER & BACK BUTTON */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(ROUTES.ADMIN_TRIPS)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all text-slate-600"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#D1F4F0] text-[#0F766E]">
                <MapPinned className="h-3.5 w-3.5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                Mission Dispatch Telemetry: #{trip._id?.slice(-6).toUpperCase()}
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Scheduled for <b>{formatWhen(trip.scheduledTime)}</b> in <b>{city.name}</b>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-xl text-xs font-black uppercase px-3 py-1.5 border ${
              trip.status === 'in_progress'
                ? 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
                : trip.status === 'completed'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-blue-50 text-blue-800 border-blue-200'
            }`}
          >
            ● {trip.status.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* 2. MISSION SPECS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Estimated Distance</p>
          <p className="text-2xl font-black text-slate-950 mt-1">{trip.distanceKm || 14.2} km</p>
          <p className="text-[10px] text-[#0F766E] font-semibold mt-0.5">AI Optimal Route</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Trip Duration</p>
          <p className="text-2xl font-black text-slate-950 mt-1">{trip.estimatedDurationMin || 28} mins</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Low Traffic Latency</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Gross Fare</p>
          <p className="text-2xl font-black text-slate-950 mt-1">₹{trip.fare || 240}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Automated Grid Billing</p>
        </div>

        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1">
            <Leaf className="h-3.5 w-3.5 text-emerald-600" /> CO₂ Offset
          </p>
          <p className="text-2xl font-black text-emerald-950 mt-1">2.4 kg</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Zero tailpipe emissions</p>
        </div>
      </div>

      {/* 3. MAIN MAP & DETAILS 2-COLUMN LAYOUT */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Route Details & Overrides (Left 6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Waypoints Timeline Card */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Navigation className="h-4 w-4 text-[#0F766E]" />
              Mission Corridor Waypoints
            </h2>

            <div className="space-y-4 relative pl-4 border-l-2 border-dashed border-slate-200 ml-2">
              <div className="relative space-y-0.5">
                <span className="absolute -left-[23px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 shadow-xs" />
                <p className="text-[11px] font-bold uppercase text-emerald-700">Origin Pickup Point</p>
                <p className="text-sm font-black text-slate-900">{trip.origin?.label || 'Origin'}</p>
              </div>

              <div className="relative space-y-0.5 pt-2">
                <span className="absolute -left-[23px] top-3.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-blue-500 shadow-xs" />
                <p className="text-[11px] font-bold uppercase text-blue-700">Destination Dropoff</p>
                <p className="text-sm font-black text-slate-900">{trip.destination?.label || 'Destination'}</p>
              </div>
            </div>
          </div>

          {/* Assigned Driver / Pilot Card */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="h-4 w-4 text-[#0F766E]" />
              Assigned EV Pilot & Commuter
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">Assigned Driver</p>
                <p className="text-xs font-black text-slate-900">{trip.assignedDriver?.name || 'Unassigned'}</p>
                <p className="text-[11px] text-slate-500">{trip.assignedDriver?.phone || '+91 98480 00000'}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">Booked By (Commuter)</p>
                <p className="text-xs font-black text-slate-900">{trip.user?.name || 'Commuter Passenger'}</p>
                <p className="text-[11px] text-slate-500">{trip.user?.email || 'passenger@routewise.ai'}</p>
              </div>
            </div>

            {/* Reassign Driver Form */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <label className="text-xs font-bold text-slate-600">Reassign Pilot</label>
              <div className="flex gap-2">
                <select
                  value={selectedDriver}
                  onChange={(e) => setSelectedDriver(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 p-2 text-xs text-slate-800"
                >
                  <option value="">Select Pilot...</option>
                  {drivers.map((d) => (
                    <option key={d.id || d._id} value={d.id || d._id}>
                      {d.name} ({d.isAvailable ? 'Online' : 'Offline'})
                    </option>
                  ))}
                </select>

                <Button
                  type="button"
                  size="sm"
                  loading={savingDriver}
                  onClick={handleDriverReassign}
                >
                  <span>Reassign</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Admin Dispatch Override Controls */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <ShieldAlert className="h-4 w-4 text-[#0F766E]" />
              Manual Dispatch Override Controls
            </h2>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Override Status</label>
                <div className="flex gap-2">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 p-2 text-xs text-slate-800"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>

                  <Button
                    type="button"
                    size="sm"
                    loading={savingStatus}
                    onClick={handleStatusOverride}
                  >
                    <span>Apply Override</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Mission Corridor Radar Map (Right 6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
                <h3 className="text-sm font-black text-slate-900">
                  Live Mission Radar & Vehicle Tracking
                </h3>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {city.name} Map
              </span>
            </div>

            <TripMap points={mapPoints} showLine={mapPoints.length >= 2} className="h-96 rounded-2xl" />

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 px-1">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>Pickup</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <span>Dropoff</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                <span>Assigned EV Cab</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
