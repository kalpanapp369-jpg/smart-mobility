import { cn } from '@/utils/cn';

const STATUS = {
  planned: {
    label: 'Planned',
    className: 'bg-blue-50 text-[#0071e3] ring-1 ring-blue-500/20',
    dotClass: 'bg-[#0071e3]',
  },
  in_progress: {
    label: 'In transit',
    className: 'bg-amber-50 text-amber-800 ring-1 ring-amber-500/20',
    dotClass: 'bg-amber-500',
  },
  completed: {
    label: 'Completed',
    className: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-500/20',
    dotClass: 'bg-emerald-600',
  },
  delayed: {
    label: 'Delayed',
    className: 'bg-red-50 text-red-800 ring-1 ring-red-500/20',
    dotClass: 'bg-red-500',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
    dotClass: 'bg-slate-400',
  },
};

export default function StatusPill({ status, className, children }) {
  const meta = STATUS[status] || STATUS.planned;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
        meta.className,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} aria-hidden="true" />
      {children || meta.label}
    </span>
  );
}
