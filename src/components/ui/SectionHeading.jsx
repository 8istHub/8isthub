import { cn } from '@/utils/cn';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', className }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
