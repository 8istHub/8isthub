import { CheckCircle2 } from 'lucide-react';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';

export default function ServiceBody({ service }) {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            What this looks like
          </h2>
          <p className="mt-5 text-lg text-muted">{service.description}</p>
          <p className="mt-6 rounded-2xl border border-line bg-surface p-5 text-white/90">
            <span className="font-semibold text-accent">Ideal for: </span>
            {service.idealFor}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            What you get
          </h2>
          <ul className="mt-5 space-y-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
