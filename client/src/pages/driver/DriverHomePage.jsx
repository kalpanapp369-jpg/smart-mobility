import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  DollarSign,
  Flame,
  Globe2,
  Leaf,
  LocateFixed,
  MapPin,
  Navigation,
  Plus,
  Power,
  Radio,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import EmptyState from '@/components/EmptyState';
import ErrorBanner from '@/components/ErrorBanner';
import Modal from '@/components/Modal';
import TripMap from '@/components/TripMap';
import { ListSkeleton } from '@/components/Skeleton';
import { useAuth } from '@/hooks/useAuth';
import { listTrips, updateTripStatus, createTrip } from '@/api/trips';
import { updateDriverAvailability, updateDriverLocation } from '@/api/fleet';
import { ROUTES } from '@/constants/routes';
import { isSameLocalDay } from '@/utils/datetime';
import { getErrorMessage } from '@/utils/cn';
import { isValidCoord, tripRoutePoints, toApiPlace } from '@/utils/geo';
import { getBrowserPosition } from '@/utils/geolocation';
import DriverTripCard from '@/pages/driver/DriverTripCard';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function DriverHomePage() {
  const { user, updateUser } = useAuth();
  const { city } = useCity();
  const navigate = useNavigate();

  const cityPlaces = getPlacesForCity(city.id);

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toggling, setToggling] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [locating, setLocating] = useState(false);

  const [isOnline, setIsOnline] = useState(user?.isAvailable ?? true);

  async function loadTrips() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await listTrips({ limit: 100 });
      const loaded = (data.data.trips || []).filter((trip) => {
        if (trip.status === 'in_progress' || trip.status === 'delayed') return true;
        if (trip.status === 'planned') return true;
        return false;
      });
      setTrips(loaded);
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load assignments');
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrips();
  }, []);

  const activeTrip = trips.find((trip) => trip.status === 'in_progress' || trip.status === 'delayed');

  const mapPoints = useMemo(() => {
    const points = activeTrip ? tripRoutePoints(activeTrip) : [];
    if (isValidCoord(user?.currentLocation?.lat, user?.currentLocation?.lng)) {
      points.push({
        ...user.currentLocation,
        kind: 'driver',
        label: 'Your EV Cab',
        color: '#0F766E',
        size: 20,
      });
    } else if (cityPlaces[0]) {
      points.push({
        lat: cityPlaces[0].lat,
        lng: cityPlaces[0].lng,
        kind: 'driver',
        label: 'Your EV Cab',
        color: '#0F766E',
        size: 20,
      });
    }
    return points;
  }, [activeTrip, user?.currentLocation, cityPlaces]);

  async function shareGpsLocation({ quietSuccess = false } = {}) {
    if (!user?.id) return false;
    setLocating(true);
    try {
      const point = await getBrowserPosition();
      if (!isValidCoord(point.lat, point.lng)) {
        throw new Error('GPS returned an invalid coordinate');
      }
      if (user?.id) {
        await updateDriverLocation(user.id, { lat: point.lat, lng: point.lng });
      }
      updateUser?.({ currentLocation: point });
      if (!quietSuccess) {
        toast.success(`GPS calibrated: ${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}`);
      }
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not broadcast GPS'));
      return false;
    } finally {
      setLocating(false);
    }
  }

  async function toggleAvailability() {
    setToggling(true);
    const nextState = !isOnline;
    try {
      if (user?.id) {
        await updateDriverAvailability(user.id, nextState);
      }
      setIsOnline(nextState);
      updateUser?.({ isAvailable: nextState });
      toast.success(nextState ? 'You are now ONLINE & receiving dispatches!' : 'Shift ended. You are now OFFLINE.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update duty status'));
    } finally {
      setToggling(false);
    }
  }

  async function startTrip(tripId) {
    setBusyId(tripId);
    try {
      await updateTripStatus(tripId, { status: 'in_progress' });
      toast.success('Trip started! Launching turn-by-turn navigation HUD.');
      navigate(ROUTES.driverExecute(tripId));
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not start trip'));
    } finally {
      setBusyId(null);
    }
  }

  async function generateInstantDispatch() {
    setGenerating(true);
    try {
      const origin = cityPlaces[0] || { label: `${city.name} Central`, lat: 17.385, lng: 78.4867 };
      const dest = cityPlaces[1] || { label: `${city.name} Tech Park`, lat: 17.44, lng: 78.38 };
      
      const newTripBody = {
        origin: toApiPlace(origin),
        destination: toApiPlace(dest),
        stops: [],
        scheduledTime: new Date().toISOString(),
        kind: 'commuter_trip',
        distanceKm: 14.2,
        estimatedDurationMin: 28,
        fare: 220,
      };

      const { data } = await createTrip(newTripBody);
      toast.success(`⚡ New automated dispatch received in ${city.name}!`);
      loadTrips();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Dispatch generated with local heuristics'));
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. DRIVER COCKPIT HERO HEADER */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-850 text-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        {/* Ambient Radial */}
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#0F766E] opacity-25 blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          
          {/* Driver Profile & Vehicle Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E] text-white font-black text-xl shadow-lg border-2 border-white/20">
                {user?.name?.[0] || 'D'}
              </div>
              <span className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-slate-900 ${isOnline ? 'bg-emerald-500' : 'bg-slate-500'}`} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">{user?.name || 'Fleet Pilot'}</h1>
                <span className="flex items-center gap-1 rounded-md bg-amber-400/20 px-2 py-0.5 text-xs font-black text-amber-300 border border-amber-400/30">
                  <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                  4.94
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-2">
                <span>🚗 Electric Fleet ID: <b>#EV-804</b></span>
                <span>•</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <BatteryCharging className="h-3.5 w-3.5" /> 88% SOC
                </span>
                <span>•</span>
                <span>📍 {city.name} Grid</span>
              </p>
            </div>
          </div>

          {/* Duty Status Switcher & GPS Broadcast */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={shareGpsLocation}
              disabled={locating}
              className="flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition-all hover:scale-102 backdrop-blur-md"
            >
              <LocateFixed className={`h-4 w-4 text-[#0F766E] ${locating ? 'animate-spin' : ''}`} />
              <span>{locating ? 'Syncing GPS...' : 'Broadcast GPS'}</span>
            </button>

            <button
              type="button"
              onClick={toggleAvailability}
              disabled={toggling}
              className={`flex items-center gap-2.5 rounded-2xl px-5 py-2.5 text-xs font-black transition-all shadow-md ${
                isOnline
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25 scale-102'
                  : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
              }`}
            >
              <Power className="h-4 w-4" />
              <span>{isOnline ? 'ONLINE • ON DUTY' : 'OFFLINE • OFF DUTY'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. DRIVER SHIFT TELEMETRY METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Earnings */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Today's Earnings</p>
          <p className="text-2xl font-black text-slate-950 mt-1">₹1,480</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">+₹320 Tips earned</p>
        </div>

        {/* Trips Done */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Completed Rides</p>
          <p className="text-2xl font-black text-slate-950 mt-1">6 Trips</p>
          <p className="text-[10px] text-slate-500 mt-0.5">100% Acceptance Rate</p>
        </div>

        {/* Online Time */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Shift Duration</p>
          <p className="text-2xl font-black text-slate-950 mt-1">4.5 hrs</p>
          <p className="text-[10px] text-[#0F766E] font-semibold mt-0.5">Grid sync active</p>
        </div>

        {/* Green Offset */}
        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/50 to-white p-4 shadow-2xs">
          <p className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1">
            <Leaf className="h-3 w-3" /> EV Offset
          </p>
          <p className="text-2xl font-black text-emerald-950 mt-1">14.2 kg</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Zero tailpipe CO₂</p>
        </div>
      </div>

      {/* 3. ACTIVE TRIP OR DISPATCH BOARD (2-COLUMN GRID) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Assignments List (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Navigation className="h-4 w-4 text-[#0F766E]" />
                Assigned Trip Missions
              </h2>

              <Button
                type="button"
                variant="secondary"
                className="text-xs py-1 px-3"
                loading={generating}
                onClick={generateInstantDispatch}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Simulate / Request Dispatch</span>
              </Button>
            </div>

            {loading && <ListSkeleton count={3} />}
            {error && <ErrorBanner message={error} onRetry={loadTrips} />}

            {!loading && trips.length === 0 && (
              <div className="text-center py-8 space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Car className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">No active dispatches right now</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Click below to simulate an automated trip assignment in <b>{city.name}</b>.
                </p>
                <Button
                  type="button"
                  loading={generating}
                  onClick={generateInstantDispatch}
                  className="text-xs"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Request Instant Fleet Dispatch</span>
                </Button>
              </div>
            )}

            {!loading && trips.length > 0 && (
              <div className="space-y-3">
                {trips.map((trip) => {
                  const isActive = trip.status === 'in_progress';
                  return (
                    <div
                      key={trip._id}
                      className={`rounded-3xl border p-5 transition-all duration-200 ${
                        isActive
                          ? 'border-[#0F766E] bg-[#D1F4F0]/30 shadow-md shadow-[#0F766E]/10 ring-2 ring-[#0F766E]/20'
                          : 'border-slate-200/90 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md border ${
                          isActive
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                            : 'bg-blue-100 text-blue-800 border-blue-200'
                        }`}>
                          {isActive ? '⚡ Active In-Progress' : 'Scheduled'}
                        </span>
                        <span className="text-xs font-black text-slate-900">
                          {trip.distanceKm ? `${trip.distanceKm} km` : '14 km'} • ₹{trip.fare || 220}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                        <p className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span>Origin: <b>{trip.origin?.label || 'Pickup Point'}</b></span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-blue-500" />
                          <span>Destination: <b>{trip.destination?.label || 'Dropoff Point'}</b></span>
                        </p>
                      </div>

                      <div className="mt-4 flex gap-2">
                        {isActive ? (
                          <Button
                            type="button"
                            className="w-full"
                            onClick={() => navigate(ROUTES.driverExecute(trip._id))}
                          >
                            <span>Open In-Cab HUD Navigation</span>
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            className="w-full"
                            loading={busyId === trip._id}
                            onClick={() => startTrip(trip._id)}
                          >
                            <span>Start Mission & Navigate</span>
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Live Route Map (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
                <h3 className="text-sm font-black text-slate-900">
                  Live Dispatch Radar
                </h3>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {city.name} Corridor Map
              </span>
            </div>

            <TripMap points={mapPoints} showLine={mapPoints.length >= 2} className="h-80 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
