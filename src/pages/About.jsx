import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';
import Story from '@/sections/about/Story';
import FlowChart from '@/sections/howwework/FlowChart';
import FinalCTA from '@/sections/shared/FinalCTA';

export default function About() {
  useDocumentTitle('About');

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Behind the stories people actually watch."
        description="We partner with ambitious brands and standout creators to craft campaigns, content, and web experiences that stick."
      />
      <Story />
      <FlowChart flowKey="aboutUs" />
      <FinalCTA />
    </>
  );
}
