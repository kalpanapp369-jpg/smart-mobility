import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const variants = {
  primary:
    'bg-[#0F766E] text-white font-bold shadow-sm shadow-[#0F766E]/25 hover:bg-[#0D6D65] hover:shadow-md hover:shadow-[#0F766E]/35 active:scale-95 focus-visible:ring-[#0F766E]',
  secondary:
    'bg-[#D1F4F0] text-[#0F766E] font-bold hover:bg-[#B9EFE9] active:scale-95 focus-visible:ring-[#0F766E]',
  outline:
    'bg-white text-slate-700 font-semibold border border-slate-200 shadow-2xs hover:bg-slate-50 hover:border-slate-300 hover:text-slate-950 active:scale-95 focus-visible:ring-[#0F766E]',
  ghost:
    'bg-transparent text-slate-700 font-semibold hover:bg-slate-100 hover:text-slate-950 active:scale-95 focus-visible:ring-[#0F766E]',
  danger:
    'bg-[#EF4444] text-white font-bold shadow-sm shadow-red-500/20 hover:bg-[#DC2626] active:scale-95 focus-visible:ring-red-400',
};

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-xl',
  md: 'h-10 px-4 text-xs sm:text-sm rounded-xl',
  lg: 'h-11 px-5 text-sm rounded-2xl',
};

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer select-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:active:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin text-current" aria-hidden="true" />}
      {children}
    </button>
  );
}
