import { Mail, MapPin } from 'lucide-react';
import { site } from '@/data/site';

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-bold tracking-tight">Let&apos;s build something.</h2>
        <p className="mt-3 text-muted">
          Tell us about your brand or page and what you want to achieve. We reply with next steps
          and a clear plan.
        </p>
      </div>

      <ul className="space-y-5">
        <li className="flex items-start gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Mail size={20} />
          </span>
          <span>
            <span className="block text-sm text-muted">Email</span>
            <a href={`mailto:${site.email}`} className="hover:text-accent">
              {site.email}
            </a>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
            <MapPin size={20} />
          </span>
          <span>
            <span className="block text-sm text-muted">Based</span>
            {site.location}
          </span>
        </li>
      </ul>

      <div className="flex gap-3">
        {site.socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-accent hover:text-accent"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </div>
  );
}
