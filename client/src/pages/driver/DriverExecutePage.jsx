import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LocateFixed } from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import ErrorBanner from '@/components/ErrorBanner';
import Modal from '@/components/Modal';
import StatusPill from '@/components/StatusPill';
import TripMap from '@/components/TripMap';
import { CardSkeleton } from '@/components/Skeleton';
import { useAuth } from '@/hooks/useAuth';
import { getTrip, updateTripStatus } from '@/api/trips';
import { updateDriverLocation } from '@/api/fleet';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/utils/cn';
import { haversineKm, isValidCoord, remainingStops, stepToward, tripRoutePoints } from '@/utils/geo';
import { getBrowserPosition } from '@/utils/geolocation';

export default function DriverExecutePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [moving, setMoving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [confirmComplete, setConfirmComplete] = useState(false);
  const [stopIndex, setStopIndex] = useState(0);

  async function loadTrip() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getTrip(id);
      setTrip(data.data.trip);
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load this trip');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrip();
  }, [id]);

  const stops = useMemo(() => remainingStops(trip), [trip]);
  const nextStop = stops[Math.min(stopIndex, Math.max(stops.length - 1, 0))];
  const routePoints = useMemo(() => {
    const points = tripRoutePoints(trip).map((point) =>
      nextStop && point.label === nextStop.label
        ? { ...point, color: '#ea580c', size: 18 }
        : point
    );
    if (isValidCoord(user?.currentLocation?.lat, user?.currentLocation?.lng)) {
      points.push({
        ...user.currentLocation,
        kind: 'driver',
        label: 'You',
        color: '#dc2626',
        size: 20,
      });
    }
    return points;
  }, [trip, user?.currentLocation, nextStop]);

  async function patchStatus(status) {
    setBusy(true);
    try {
      const payload = { status };
      if (status === 'completed' && trip.estimatedDurationMin != null) {
        payload.actualDurationMin = trip.estimatedDurationMin;
      }
      const { data } = await updateTripStatus(trip._id, payload);
      setTrip(data.data.trip);
      toast.success(status === 'completed' ? 'Trip completed' : 'Status updated');
      if (status === 'completed') navigate(ROUTES.DRIVER);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update trip'));
    } finally {
      setBusy(false);
      setConfirmComplete(false);
    }
  }

  async function shareGpsLocation() {
    if (!user?.id) return;
    setLocating(true);
    try {
      const point = await getBrowserPosition();
      if (!isValidCoord(point.lat, point.lng)) {
        throw new Error('GPS returned an invalid coordinate');
      }
      const { data } = await updateDriverLocation(user.id, { lat: point.lat, lng: point.lng });
      updateUser(data.data.driver);
      toast.success('GPS pin updated');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not read GPS'));
    } finally {
      setLocating(false);
    }
  }

  async function simulateMove() {
    if (!user?.id || !nextStop) {
      toast.error('No mapped next stop to move toward');
      return;
    }
    const from = isValidCoord(user.currentLocation?.lat, user.currentLocation?.lng)
      ? user.currentLocation
      : trip.origin;
    if (!isValidCoord(from?.lat, from?.lng)) {
      toast.error('Set a start location first by going online on the jobs screen');
      return;
    }

    setMoving(true);
    try {
      let nextPoint = stepToward(from, nextStop, 0.4);
      if (haversineKm(nextPoint, nextStop) < 0.35) {
        nextPoint = { lat: nextStop.lat, lng: nextStop.lng };
        setStopIndex((current) => Math.min(current + 1, Math.max(stops.length - 1, 0)));
      }
      const { data } = await updateDriverLocation(user.id, {
        lat: nextPoint.lat,
        lng: nextPoint.lng,
      });
      updateUser(data.data.driver);
      toast.success('Location updated');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update location'));
    } finally {
      setMoving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton className="h-[50svh]" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div>
        <ErrorBanner message={error || 'Trip not found'} onRetry={loadTrip} />
        <Link to={ROUTES.DRIVER} className="mt-4 inline-block text-sm font-medium text-primary-700">
          Back to jobs
        </Link>
      </div>
    );
  }

  const active = trip.status === 'in_progress' || trip.status === 'delayed';

  return (
    <div className="-mx-4 flex min-h-[calc(100svh-8rem)] flex-col gap-4 sm:-mx-6 lg:-mx-8">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.DRIVER} className="text-sm font-medium text-primary-700">
          ← Jobs
        </Link>
        <StatusPill status={trip.status} />
      </div>

      <TripMap
        points={routePoints}
        showLine
        autoFit="once"
        className="h-[42svh] min-h-[16rem] rounded-none border-x-0 sm:mx-6 sm:rounded-2xl sm:border"
        emptyMessage="This trip has no mapped coordinates yet."
      />

      <div className="mt-auto space-y-4 px-4 pb-6 sm:px-6 lg:px-8">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Next stop</p>
          <p className="mt-1 text-lg font-semibold leading-7 text-neutral-900">
            {nextStop?.label || trip.destination?.label || 'No mapped stop'}
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            {trip.origin?.label} → {trip.destination?.label}
          </p>
          <Button
            className="mt-4 min-h-12 w-full text-base"
            loading={locating}
            onClick={shareGpsLocation}
          >
            <LocateFixed className="h-4 w-4" />
            Use my location
          </Button>
          <Button
            className="mt-2 min-h-12 w-full text-base"
            variant="secondary"
            loading={moving}
            onClick={simulateMove}
          >
            Simulate toward next stop
          </Button>
        </Card>

        {trip.status === 'planned' && (
          <Button className="min-h-12 w-full text-base" loading={busy} onClick={() => patchStatus('in_progress')}>
            Start trip
          </Button>
        )}
        {trip.status === 'in_progress' && (
          <Button
            className="min-h-12 w-full text-base"
            variant="outline"
            loading={busy}
            onClick={() => patchStatus('delayed')}
          >
            Mark delayed
          </Button>
        )}
        {active && (
          <Button
            className="min-h-12 w-full text-base"
            variant="danger"
            loading={busy}
            onClick={() => setConfirmComplete(true)}
          >
            Complete trip
          </Button>
        )}
      </div>

      <Modal
        open={confirmComplete}
        title="Complete this trip?"
        onClose={() => setConfirmComplete(false)}
        footer={
          <>
            <Button variant="ghost" className="min-h-12" onClick={() => setConfirmComplete(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              className="min-h-12"
              loading={busy}
              onClick={() => patchStatus('completed')}
            >
              Complete trip
            </Button>
          </>
        }
      >
        <p className="text-sm leading-6 text-neutral-600">
          Confirm only when the last stop is done. Dispatch will see this job as completed.
        </p>
      </Modal>
    </div>
  );
}
