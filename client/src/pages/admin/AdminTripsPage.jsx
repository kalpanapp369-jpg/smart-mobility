import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Filter,
  Flame,
  MapPin,
  MapPinned,
  Navigation,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Truck,
  User,
  UserCheck,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Modal from '@/components/Modal';
import { TableSkeleton } from '@/components/Skeleton';
import { listTrips, assignDriver, createTrip } from '@/api/trips';
import { listDrivers } from '@/api/users';
import { ROUTES } from '@/constants/routes';
import { endOfDayIso, formatWhen, startOfDayIso } from '@/utils/datetime';
import { haversineKm, isValidCoord, toApiPlace } from '@/utils/geo';
import { getErrorMessage } from '@/utils/cn';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function AdminTripsPage() {
  const navigate = useNavigate();
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [status, setStatus] = useState('');
  const [driverId, setDriverId] = useState('');
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assignTrip, setAssignTrip] = useState(null);
  const [assigning, setAssigning] = useState(false);
  const [creating, setCreating] = useState(false);

  async function loadDrivers() {
    try {
      const { data } = await listDrivers();
      setDrivers(data.data.drivers || []);
    } catch (err) {
      console.error('Could not load drivers', err);
    }
  }

  useEffect(() => {
    loadDrivers();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 20 };
      if (status) params.status = status;
      if (driverId) params.driver = driverId;
      const { data } = await listTrips(params);
      setTrips(data.data.trips || []);
      setPagination(data.data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load trips');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [status, driverId, page]);

  async function handleAssign(driver) {
    if (!assignTrip?._id) return;
    setAssigning(true);
    try {
      await assignDriver(assignTrip._id, driver.id || driver._id);
      toast.success(`Trip dispatched to Pilot ${driver.name}!`);
      setAssignTrip(null);
      load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not assign driver'));
    } finally {
      setAssigning(false);
    }
  }

  async function simulateGlobalDispatch() {
    setCreating(true);
    try {
      const origin = cityPlaces[0] || { label: `${city.name} Central`, lat: 17.385, lng: 78.4867 };
      const dest = cityPlaces[1] || { label: `${city.name} Tech Park`, lat: 17.44, lng: 78.38 };

      await createTrip({
        origin: toApiPlace(origin),
        destination: toApiPlace(dest),
        stops: [],
        scheduledTime: new Date().toISOString(),
        kind: 'commuter_trip',
        distanceKm: 16.4,
        estimatedDurationMin: 32,
        fare: 310,
      });

      toast.success(`⚡ Smart Corridor Mission created in ${city.name}!`);
      load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not simulate dispatch'));
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#D1F4F0] text-[#0F766E] shadow-xs">
              <MapPinned className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Trip Dispatch & AI Assignment Center
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Monitor, assign, and manage all multi-modal commuter trips and EV fleet missions in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            className="text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white shadow-md shadow-[#0F766E]/20 transition-all hover:scale-105 hover:shadow-lg"
            loading={creating}
            onClick={simulateGlobalDispatch}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Simulate Smart Dispatch</span>
          </Button>
        </div>
      </div>

      {/* 2. FILTER STRIP */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
        <div className="flex flex-wrap gap-2">
          {['', 'planned', 'in_progress', 'completed', 'delayed'].map((s) => (
            <button
              key={s || 'all'}
              type="button"
              onClick={() => {
                setPage(1);
                setStatus(s);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                status === s
                  ? 'bg-slate-950 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s ? s.replace('_', ' ').toUpperCase() : 'ALL MISSIONS'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400">Driver Filter:</span>
          <select
            value={driverId}
            onChange={(e) => {
              setPage(1);
              setDriverId(e.target.value);
            }}
            className="rounded-xl border border-slate-200 p-1.5 text-xs text-slate-800 focus:border-[#0F766E] focus:outline-none"
          >
            <option value="">All Drivers</option>
            {drivers.map((d) => (
              <option key={d.id || d._id} value={d.id || d._id}>
                {d.name} ({d.isAvailable ? 'Online' : 'Offline'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. TRIPS TABLE / LIST WITH HOVER LIFTS */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <Navigation className="h-4 w-4 text-[#0F766E]" />
            Active Transit & Fleet Dispatches ({pagination.total || trips.length})
          </h2>
          <span className="text-xs font-bold text-slate-400">
            Page {pagination.page} of {pagination.totalPages || 1}
          </span>
        </div>

        {loading && <TableSkeleton rows={5} />}

        {!loading && trips.length === 0 && (
          <div className="text-center py-10 space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Car className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">No trips found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Click "Simulate Smart Dispatch" to generate active commuter rides.
            </p>
          </div>
        )}

        {!loading && trips.length > 0 && (
          <div className="space-y-3">
            {trips.map((t) => {
              const isProgress = t.status === 'in_progress';
              const isCompleted = t.status === 'completed';
              const isPlanned = t.status === 'planned';

              return (
                <div
                  key={t._id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0F766E]/40 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  {/* Route & Timestamps */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md text-[10px] font-black uppercase px-2 py-0.5 border ${
                          isProgress
                            ? 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-blue-50 text-blue-800 border-blue-200'
                        }`}
                      >
                        {t.status.replace('_', ' ')}
                      </span>
                      <span className="text-[11px] text-slate-400 font-semibold">
                        {formatWhen(t.scheduledTime)}
                      </span>
                    </div>

                    <div className="text-xs text-slate-900 font-extrabold flex items-center gap-2 group-hover:text-[#0F766E] transition-colors">
                      <span>{t.origin?.label?.split(',')[0]}</span>
                      <span className="text-slate-400">→</span>
                      <span>{t.destination?.label?.split(',')[0]}</span>
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium">
                      {t.distanceKm ? `${t.distanceKm} km` : '14 km'} • {t.estimatedDurationMin ? `${t.estimatedDurationMin} mins` : '28 mins'} • Fare: <b>₹{t.fare || 220}</b>
                    </p>
                  </div>

                  {/* Assigned Driver / Actions */}
                  <div className="flex items-center gap-3 self-start md:self-center shrink-0">
                    <div className="text-right">
                      <p className="text-[10px] uppercase font-bold text-slate-400">Pilot Assigned</p>
                      <p className="text-xs font-black text-slate-900">
                        {t.assignedDriver?.name || (
                          <span className="text-amber-600 font-bold">Unassigned</span>
                        )}
                      </p>
                    </div>

                    {isPlanned && (
                      <Button
                        type="button"
                        size="sm"
                        className="text-xs font-bold transition-all hover:scale-105"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAssignTrip(t);
                        }}
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Assign Driver</span>
                      </Button>
                    )}

                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="text-xs font-bold transition-all hover:scale-105"
                      onClick={() => navigate(`/admin/trips/${t._id}`)}
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. DRIVER ASSIGNMENT MODAL */}
      {assignTrip && (
        <Modal
          open={Boolean(assignTrip)}
          onClose={() => setAssignTrip(null)}
          title="⚡ AI Smart Driver Dispatch"
        >
          <div className="space-y-4 py-2">
            <div className="rounded-2xl bg-slate-50 p-3 border border-slate-200 text-xs">
              <p className="font-bold text-slate-900">
                Route: {assignTrip.origin?.label?.split(',')[0]} → {assignTrip.destination?.label?.split(',')[0]}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Distance: {assignTrip.distanceKm || 14} km • Scheduled: {formatWhen(assignTrip.scheduledTime)}
              </p>
            </div>

            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">
              Available Online Pilots in {city.name}
            </h4>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {drivers.map((d) => (
                <div
                  key={d.id || d._id}
                  className="flex items-center justify-between p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all text-xs"
                >
                  <div>
                    <p className="font-extrabold text-slate-900">{d.name}</p>
                    <p className="text-[11px] text-slate-500">{d.phone || 'Fleet Pilot'}</p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    loading={assigning}
                    onClick={() => handleAssign(d)}
                  >
                    <span>Dispatch Mission</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
