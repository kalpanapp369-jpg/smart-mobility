import Field, { controlClass } from '@/components/Field';
import { cn } from '@/utils/cn';

export default function Textarea({
  id,
  label,
  error,
  helperText,
  className,
  rows = 4,
  ...props
}) {
  return (
    <Field id={id} label={label} helperText={helperText} error={error}>
      {({ describedBy, invalid }) => (
        <textarea
          id={id}
          rows={rows}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={cn(controlClass(invalid, 'py-2.5'), className)}
          {...props}
        />
      )}
    </Field>
  );
}
