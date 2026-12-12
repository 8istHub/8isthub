import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';

import FinalCTA from '@/sections/shared/FinalCTA';
import FlowChart from '@/sections/howwework/FlowChart';
import HorizontalCard from '@/sections/howwework/HorizontalCards';
import SuccessBoard from '@/sections/creators/SuccessBoard';


export default function HowWeWork() {
  useDocumentTitle('How We Work');

  return (
    <>
      <PageHeader
        eyebrow="How we work"
        title="From first brief to live rollout."
        description="From initial discovery and creative direction to live campaigns and web launches—see how we take ideas from brief to rollout."
      />
      {/* <ProcessSteps eyebrow="The process" title="From brief to boom." /> */}

      <FlowChart flowKey="howWeWork"/>
      <SuccessBoard />
      <HorizontalCard />
      <FinalCTA />
    </>
  );
}
