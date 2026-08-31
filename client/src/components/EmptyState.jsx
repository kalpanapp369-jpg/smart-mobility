import { Inbox } from 'lucide-react';
import { cn } from '@/utils/cn';
import Button from '@/components/Button';

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'Content will appear in this space once it is available.',
  icon: Icon = Inbox,
  action,
  cta,
  className,
}) {
  return (
    <div
      className={cn(
        'flex min-h-[16rem] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-10 text-center',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-soft ring-1 ring-slate-200/80">
        <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">{description}</p>
      {(cta || action) && (
        <div className="mt-6">
          {cta && (
            <Button variant={cta.variant || 'primary'} onClick={cta.onClick}>
              {cta.label}
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
