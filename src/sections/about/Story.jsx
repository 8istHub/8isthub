import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';

export default function Story() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
           Where cultural talent meets sharp execution.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-lg text-muted">
            <p>
             8ist Hub exists to close the gap between ambitious brands that need cultural relevance and creators who need high-impact partnerships.
            </p>
            <p>
              We bring every piece under one roof: pairing brands with celebrities and top creators, leading creative direction and marketing campaigns, and building custom web experiences that convert.
            </p>
            <p>
              Every campaign is built from the ground up to earn real attention—not just impressions.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
