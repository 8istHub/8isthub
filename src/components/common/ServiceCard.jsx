import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/60"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Icon size={26} />
        </span>
        <span className="font-display text-sm text-muted">{service.number}</span>
      </div>
      <h3 className="mt-8 font-display text-2xl font-semibold">{service.title}</h3>
      <p className="mt-3 flex-1 text-muted">{service.short}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">
        View Details
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
