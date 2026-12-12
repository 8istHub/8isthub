import useDocumentTitle from '@/hooks/useDocumentTitle';
import Hero from '@/sections/home/Hero';
import ServicesOverview from '@/sections/home/ServicesOverview';
import Speed from '@/sections/home/Speed';
import Testimonials from '@/sections/home/Testimonials';
import FAQSection from '@/sections/shared/FAQSection';
import FinalCTA from '@/sections/shared/FinalCTA';
import LogoMarquee from '@/components/layout/LogoMarquee';

export default function Home() {
  useDocumentTitle();

  return (
    <>
      <Hero />
      {/* <LogoMarquee /> */}
      <ServicesOverview />
      <Speed />
      {/* <ProcessSteps /> */}
      {/* <FeaturedWork /> */}
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
