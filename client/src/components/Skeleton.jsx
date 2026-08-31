import { cn } from '@/utils/cn';

function Bone({ className }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg bg-slate-200/80',
        'after:absolute after:inset-0 after:-translate-x-full after:animate-[shimmer_1.2s_infinite] after:bg-gradient-to-r after:from-transparent after:via-white/60 after:to-transparent',
        className
      )}
    />
  );
}

export function Skeleton({ className }) {
  return <Bone className={className} />;
}

export function CardSkeleton({ className }) {
  return (
    <div className={cn('rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft', className)}>
      <Bone className="h-4 w-32" />
      <Bone className="mt-3 h-3 w-48" />
      <Bone className="mt-6 h-24 w-full" />
    </div>
  );
}

export function ListSkeleton({ rows = 4, className }) {
  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-soft">
          <Bone className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Bone className="h-3 w-1/3" />
            <Bone className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, className }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft', className)}>
      <div className="grid grid-cols-4 gap-4 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <Bone className="h-3 w-16" />
        <Bone className="h-3 w-20" />
        <Bone className="h-3 w-14" />
        <Bone className="h-3 w-12" />
      </div>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="grid grid-cols-4 gap-4 border-b border-slate-50 px-4 py-3 last:border-0">
          <Bone className="h-3 w-24" />
          <Bone className="h-3 w-32" />
          <Bone className="h-3 w-16" />
          <Bone className="h-3 w-20" />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton({ className }) {
  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex items-center justify-between">
        <Bone className="h-8 w-64 rounded-xl" />
        <Bone className="h-8 w-28 rounded-xl" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Bone className="h-24 rounded-3xl" />
        <Bone className="h-24 rounded-3xl" />
        <Bone className="h-24 rounded-3xl" />
        <Bone className="h-24 rounded-3xl" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Bone className="h-80 rounded-3xl" />
        <Bone className="h-80 rounded-3xl" />
      </div>
    </div>
  );
}
