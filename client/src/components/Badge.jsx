import { cn } from '@/utils/cn';

const variants = {
  default: 'bg-slate-100 text-slate-700',
  primary: 'bg-blue-50 text-[#0071e3]',
  secondary: 'bg-purple-50 text-purple-700',
  accent: 'bg-teal-50 text-teal-700',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-800',
  danger: 'bg-red-50 text-red-700',
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
