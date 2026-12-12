import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';
import ServicesOverview from '@/sections/home/ServicesOverview';
import FlowChart from '@/sections/howwework/FlowChart';
import FAQSection from '@/sections/shared/FAQSection';
import FinalCTA from '@/sections/shared/FinalCTA';

export default function Services() {
  useDocumentTitle('Services');

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Built for creators. Engineered for brands"
        description="From celebrity partnerships and creative marketing to full-scale website production, we handle every layer of your digital presence."
      />
      <ServicesOverview />
      <FlowChart flowKey="service" />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
