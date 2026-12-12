import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion from '@/components/ui/Accordion';
import { faqs } from '@/data/faqs';

export default function FAQSection() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked questions." />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  );
}
