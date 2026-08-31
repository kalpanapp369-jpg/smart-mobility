import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/Button';
import StatusPill from '@/components/StatusPill';
import { ROUTES } from '@/constants/routes';
import { formatWhen } from '@/utils/datetime';

const TOUCH = 'min-h-12 w-full text-base sm:w-auto';

export default function DriverTripCard({
  trip,
  busy,
  onStart,
  onDelay,
  onComplete,
}) {
  const navigate = useNavigate();
  const active = trip.status === 'in_progress' || trip.status === 'delayed';

  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-base font-semibold leading-6 text-neutral-900">
            {trip.origin?.label} → {trip.destination?.label}
          </p>
          <p className="mt-1 text-sm text-neutral-500">{formatWhen(trip.scheduledTime)}</p>
        </div>
        <StatusPill status={trip.status} />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {trip.status === 'planned' && (
          <Button className={TOUCH} loading={busy} onClick={() => onStart(trip)}>
            Start trip
          </Button>
        )}
        {trip.status === 'in_progress' && (
          <Button className={TOUCH} variant="outline" loading={busy} onClick={() => onDelay(trip)}>
            Mark delayed
          </Button>
        )}
        {active && (
          <Button className={TOUCH} variant="danger" loading={busy} onClick={() => onComplete(trip)}>
            Complete trip
          </Button>
        )}
        {active && (
          <Button
            className={TOUCH}
            variant="secondary"
            onClick={() => navigate(ROUTES.driverTrip(trip._id))}
          >
            Open live map
          </Button>
        )}
        {!active && trip.status === 'planned' && (
          <Link
            to={ROUTES.driverTrip(trip._id)}
            className="inline-flex min-h-12 items-center justify-center rounded-xl text-sm font-medium text-primary-700"
          >
            Preview route
          </Link>
        )}
      </div>
    </article>
  );
}
