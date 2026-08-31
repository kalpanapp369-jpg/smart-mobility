import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Select from '@/components/Select';
import StatusPill from '@/components/StatusPill';
import EmptyState from '@/components/EmptyState';
import ErrorBanner from '@/components/ErrorBanner';
import TripMap from '@/components/TripMap';
import { CardSkeleton } from '@/components/Skeleton';
import { getTrip } from '@/api/trips';
import { predictDisruption } from '@/api/ai';
import { createTripLog, listTripLogs } from '@/api/logs';
import { formatWhen } from '@/utils/datetime';
import { isValidCoord } from '@/utils/geo';
import { cn, getErrorMessage } from '@/utils/cn';

const STEPS = [
  { key: 'planned', label: 'Planned' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'completed', label: 'Completed' },
];

const RISK_STYLES = {
  low: 'bg-success-50 text-success-800 ring-success-200',
  medium: 'bg-warning-50 text-warning-800 ring-warning-200',
  high: 'bg-danger-50 text-danger-800 ring-danger-200',
};

function stepIndex(status) {
  if (status === 'completed') return 2;
  if (status === 'in_progress' || status === 'delayed') return 1;
  return 0;
}

export default function TripDetailView({
  backTo,
  backLabel = 'Back',
  extras,
}) {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [riskOpen, setRiskOpen] = useState(false);
  const [riskLoading, setRiskLoading] = useState(false);
  const [riskError, setRiskError] = useState(null);
  const [riskNonce, setRiskNonce] = useState(0);
  const [logs, setLogs] = useState([]);
  const [logsError, setLogsError] = useState(null);
  const [logForm, setLogForm] = useState({
    delayMinutes: '0',
    congestionLevel: 'medium',
    weatherCondition: 'Clear',
    notes: '',
  });
  const [savingLog, setSavingLog] = useState(false);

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

  useEffect(() => {
    if (!trip?._id || trip.aiDisruptionRisk?.level) return undefined;
    let cancelled = false;

    async function loadRisk() {
      setRiskLoading(true);
      setRiskError(null);
      try {
        const { data } = await predictDisruption({ tripId: trip._id });
        if (!cancelled) {
          setTrip((current) =>
            current
              ? {
                  ...current,
                  aiDisruptionRisk: {
                    level: data.data.level,
                    reason: data.data.reason,
                    confidence: data.data.confidence,
                  },
                }
              : current
          );
        }
      } catch (err) {
        if (!cancelled) {
          const message = getErrorMessage(err, 'Could not predict disruption');
          setRiskError(message);
          toast.error(message);
        }
      } finally {
        if (!cancelled) setRiskLoading(false);
      }
    }

    loadRisk();
    return () => {
      cancelled = true;
    };
  }, [trip?._id, trip?.aiDisruptionRisk?.level, riskNonce]);

  useEffect(() => {
    if (!trip?._id || !['completed', 'delayed'].includes(trip.status)) return undefined;
    let cancelled = false;

    async function loadLogs() {
      try {
        const { data } = await listTripLogs(trip._id);
        if (!cancelled) {
          setLogs(data.data.logs || []);
          setLogsError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const message = getErrorMessage(err, 'Could not load trip logs');
          setLogsError(message);
          toast.error(message);
        }
      }
    }

    loadLogs();
    return () => {
      cancelled = true;
    };
  }, [trip?._id, trip?.status]);

  const mapPoints = useMemo(() => {
    if (!trip) return [];
    const points = [];
    if (isValidCoord(trip.origin?.lat, trip.origin?.lng)) {
      points.push({ ...trip.origin, kind: 'origin', color: '#059669' });
    }
    (trip.stops || []).forEach((stop, index) => {
      if (isValidCoord(stop?.lat, stop?.lng)) {
        points.push({ ...stop, kind: `stop-${index}`, color: '#d97706' });
      }
    });
    if (isValidCoord(trip.destination?.lat, trip.destination?.lng)) {
      points.push({ ...trip.destination, kind: 'destination', color: '#4f46e5' });
    }
    return points;
  }, [trip]);

  const activeStep = stepIndex(trip?.status);
  const risk = trip?.aiDisruptionRisk;

  async function submitLog(event) {
    event.preventDefault();
    setSavingLog(true);
    try {
      await createTripLog({
        tripId: trip._id,
        delayMinutes: Number(logForm.delayMinutes) || 0,
        congestionLevel: logForm.congestionLevel,
        weatherCondition: logForm.weatherCondition.trim(),
        notes: logForm.notes.trim() || undefined,
      });
      toast.success('Feedback saved');
      const { data } = await listTripLogs(trip._id);
      setLogs(data.data.logs || []);
      setLogForm((current) => ({ ...current, notes: '' }));
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save feedback'));
    } finally {
      setSavingLog(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <CardSkeleton />
        <CardSkeleton className="h-80" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="mx-auto max-w-3xl">
        <ErrorBanner message={error || 'Trip not found'} onRetry={loadTrip} />
        <Link to={backTo} className="mt-4 inline-block text-sm font-medium text-primary-700">
          {backLabel}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to={backTo} className="text-sm font-medium text-primary-700">
        ← {backLabel}
      </Link>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-neutral-500">{formatWhen(trip.scheduledTime)}</p>
          <h2 className="mt-1 break-words text-xl font-semibold text-neutral-900">
            {trip.origin?.label} → {trip.destination?.label}
          </h2>
        </div>
        <StatusPill status={trip.status} />
      </div>

      <TripMap points={mapPoints} showLine className="h-80" />

      <Card title="Status">
        <ol className="grid grid-cols-3 gap-2">
          {STEPS.map((step, index) => {
            const done = index <= activeStep && trip.status !== 'cancelled';
            return (
              <li
                key={step.key}
                className={cn(
                  'rounded-xl px-3 py-3 text-center text-xs font-medium',
                  done ? 'bg-primary-50 text-primary-800' : 'bg-neutral-50 text-neutral-400'
                )}
              >
                <span className="block text-[10px] uppercase tracking-wide">{index + 1}</span>
                {step.label}
              </li>
            );
          })}
        </ol>
        {trip.status === 'delayed' && (
          <p className="mt-3 text-sm text-danger-700">This trip is marked delayed.</p>
        )}
        {trip.status === 'cancelled' && (
          <p className="mt-3 text-sm text-neutral-500">This trip was cancelled.</p>
        )}
      </Card>

      {typeof extras === 'function' ? extras(trip, setTrip) : extras}

      <Card title="AI disruption risk">
        {riskLoading && !risk?.level && (
          <p className="text-sm text-neutral-500">Checking historical delay patterns…</p>
        )}
        {riskError && !riskLoading && !risk?.level && (
          <ErrorBanner message={riskError} onRetry={() => setRiskNonce((value) => value + 1)} />
        )}
        {risk?.level && (
          <>
            <button
              type="button"
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset',
                RISK_STYLES[risk.level] || RISK_STYLES.medium
              )}
              onClick={() => setRiskOpen((open) => !open)}
              aria-expanded={riskOpen}
            >
              {risk.level} risk
              <ChevronDown className={cn('h-3.5 w-3.5 transition', riskOpen && 'rotate-180')} />
            </button>
            {riskOpen && (
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {risk.reason}
                {risk.confidence != null && (
                  <span className="mt-1 block text-xs text-neutral-400">
                    Confidence {Math.round(risk.confidence * 100)}%
                  </span>
                )}
              </p>
            )}
          </>
        )}
      </Card>

      {trip.status === 'completed' && (
        <Card title="Log feedback" description="Help the next commuter with delay and weather notes.">
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={submitLog}>
            <Input
              id="delay"
              label="Delay (minutes)"
              type="number"
              min="0"
              value={logForm.delayMinutes}
              onChange={(event) => setLogForm((current) => ({ ...current, delayMinutes: event.target.value }))}
            />
            <Select
              id="congestion"
              label="Congestion"
              value={logForm.congestionLevel}
              onChange={(event) => setLogForm((current) => ({ ...current, congestionLevel: event.target.value }))}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
            <Input
              id="weather"
              label="Weather"
              value={logForm.weatherCondition}
              onChange={(event) => setLogForm((current) => ({ ...current, weatherCondition: event.target.value }))}
            />
            <Input
              id="notes"
              label="Notes"
              value={logForm.notes}
              onChange={(event) => setLogForm((current) => ({ ...current, notes: event.target.value }))}
            />
            <div className="sm:col-span-2">
              <Button type="submit" loading={savingLog}>
                Save feedback
              </Button>
            </div>
          </form>
          {logsError && (
            <ErrorBanner
              className="mt-4"
              message={logsError}
              onRetry={() => {
                setLogsError(null);
                listTripLogs(trip._id)
                  .then(({ data }) => setLogs(data.data.logs || []))
                  .catch((err) => {
                    const message = getErrorMessage(err, 'Could not load trip logs');
                    setLogsError(message);
                    toast.error(message);
                  });
              }}
            />
          )}
          {logs.length === 0 ? (
            <EmptyState
              className="mt-6 min-h-[8rem]"
              title="No logs yet"
              description="Your first feedback entry will appear here."
            />
          ) : (
            <ul className="mt-6 space-y-2 text-sm text-neutral-600">
              {logs.map((log) => (
                <li key={log._id} className="rounded-xl bg-neutral-50 px-3 py-2">
                  {log.delayMinutes} min delay · {log.congestionLevel} congestion · {log.weatherCondition}
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
