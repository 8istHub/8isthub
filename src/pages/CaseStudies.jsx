import { useState } from 'react';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import CaseStudyCard from '@/components/common/CaseStudyCard';
import FinalCTA from '@/sections/shared/FinalCTA';
import { caseStudies, caseStudyCategories } from '@/data/caseStudies';
import { cn } from '@/utils/cn';
import SuccessBoard from "@/sections/creators/SuccessBoard";

export default function CaseStudies() {
  useDocumentTitle('Case Studies');
  const [category, setCategory] = useState('All');

  const visible =
    category === 'All' ? caseStudies : caseStudies.filter((study) => study.category === category);

  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title="Proven results."
        description="A look at the campaigns, pages and edits we are proud of."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter by category">
            {caseStudyCategories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={cn(
                  'rounded-full border px-5 py-2 text-sm font-medium transition',
                  category === item
                    ? 'border-accent bg-accent text-ink'
                    : 'border-line text-white/80 hover:border-accent hover:text-accent',
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((study, index) => (
              <Reveal key={study.id} delay={(index % 3) * 0.08}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SuccessBoard />
      <FinalCTA />

    </>
  );
}
