import { cn } from '@/utils/cn';

export default function Card({
  children,
  className,
  title,
  description,
  header,
  footer,
  interactive = false,
  as: Tag = 'section',
  ...props
}) {
  return (
    <Tag
      className={cn(
        'rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-slate-800',
        'transition-all duration-300',
        interactive &&
          'cursor-pointer hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,157,139,0.08)] hover:border-[#0F9D8B]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8B]',
        className
      )}
      {...props}
    >
      {(header || title || description) && (
        <header className="mb-5">
          {header}
          {title && <h2 className="text-base font-extrabold tracking-tight text-slate-900">{title}</h2>}
          {description && <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-500">{description}</p>}
        </header>
      )}
      {children}
      {footer && <footer className="mt-6 border-t border-slate-100 pt-4">{footer}</footer>}
    </Tag>
  );
}
