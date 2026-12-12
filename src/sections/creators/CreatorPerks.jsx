import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import { creatorPerks } from '@/data/values';

export default function CreatorPerks() {
  return (
    <section className="border-y border-line bg-surface py-20">
      <Container className="grid gap-6 md:grid-cols-3">
        {creatorPerks.map((perk, index) => (
          <Reveal key={perk.title} delay={index * 0.08} className="h-full">
            <div className="h-full rounded-3xl border border-line bg-surface2 p-7">
              <p className="font-display text-sm text-accent">0{index + 1}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold">{perk.title}</h3>
              <p className="mt-3 text-muted">{perk.text}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
