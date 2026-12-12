import { cn } from '@/utils/cn';

export default function CaseStudyCard({ study }) {
  return (
    <article className="group">
      <div
        className={cn(
          'relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-gradient-to-br',
          study.gradient,
        )}
      >
        {study.image && (
          <img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium backdrop-blur">
          {study.category}
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold transition group-hover:text-accent">
        {study.title}
      </h3>
      <p className="mt-2 text-muted">{study.summary}</p>
    </article>
  );
}
