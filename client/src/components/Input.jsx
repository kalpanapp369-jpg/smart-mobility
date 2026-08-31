import Field, { controlClass } from '@/components/Field';
import { cn } from '@/utils/cn';

export default function Input({
  id,
  label,
  error,
  helperText,
  hint,
  className,
  type = 'text',
  ...props
}) {
  const help = helperText || hint;

  return (
    <Field id={id} label={label} helperText={help} error={error}>
      {({ describedBy, invalid }) => (
        <input
          id={id}
          type={type}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={cn(controlClass(invalid, 'h-10'), className)}
          {...props}
        />
      )}
    </Field>
  );
}
