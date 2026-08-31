import Button from '@/components/Button';
import { cn } from '@/utils/cn';
import { AlertCircle } from 'lucide-react';

export default function ErrorBanner({ message, onRetry, className }) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50/70 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className="flex items-center gap-2.5">
        <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
        <p>{message || 'Something went wrong. Try again.'}</p>
      </div>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="border-red-200 text-red-700 hover:bg-red-100/60"
        >
          Retry
        </Button>
      )}
    </div>
  );
}
