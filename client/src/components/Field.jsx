export default function Field({ id, label, helperText, error, children }) {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-slate-700">
          {label}
        </label>
      )}
      {children({ describedBy, invalid: Boolean(error) })}
      {helperText && !error && (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {helperText}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-[#ff3b30]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const controlClass = (invalid, extra = '') =>
  [
    'w-full min-w-0 max-w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 shadow-xs transition-all duration-150',
    'placeholder:text-slate-400',
    'focus:outline-none focus:ring-4 focus:ring-[#0071e3]/10 focus:border-[#0071e3]',
    invalid ? 'border-[#ff3b30] focus:ring-red-500/10 focus:border-[#ff3b30]' : 'border-slate-200/90 hover:border-slate-300',
    extra,
  ]
    .filter(Boolean)
    .join(' ');
