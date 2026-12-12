import { cn } from '@/utils/cn';

/** Labelled input / textarea / select. Pass `as="textarea"` or `as="select"` (with <option> children). */
export default function Field({ label, name, error, as: Tag = 'input', className, children, ...rest }) {
  return (
    <label htmlFor={name} className={cn('block', className)}>
      <span className="mb-2 block text-sm font-medium text-white/80">{label}</span>
      <Tag
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full rounded-xl border border-line bg-surface px-4 py-3 text-white placeholder:text-muted/70 focus:border-accent focus:ring-1 focus:ring-accent',
          error && 'border-red-400',
        )}
        {...(Tag === 'textarea' ? { rows: 5 } : {})}
        {...rest}
      >
        {children}
      </Tag>
      {error && <span className="mt-1 block text-sm text-red-400">{error}</span>}
    </label>
  );
}
