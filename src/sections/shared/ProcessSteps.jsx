
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { processSteps } from '@/data/process';

export default function ProcessSteps({
  eyebrow = 'How we work',
  title = 'The growth blueprint.',
  subtitle,
}) {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 0.08}
              className="h-full"
            >
              <div className="h-full rounded-3xl border border-line bg-surface p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/50 font-display text-lg text-accent">
                  {step.number}
                </span>

                <h3 className="mt-6 font-display text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-muted">
                  {step.text}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {step.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-accent">+</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
