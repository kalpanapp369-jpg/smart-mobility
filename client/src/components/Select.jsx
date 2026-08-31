import Field, { controlClass } from '@/components/Field';
import { cn } from '@/utils/cn';

export default function Select({
  id,
  label,
  error,
  helperText,
  className,
  children,
  ...props
}) {
  return (
    <Field id={id} label={label} helperText={helperText} error={error}>
      {({ describedBy, invalid }) => (
        <select
          id={id}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={cn(controlClass(invalid, 'h-10'), className)}
          {...props}
        >
          {children}
        </select>
      )}
    </Field>
  );
}
