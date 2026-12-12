import { useParams } from 'react-router-dom';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';
import Button from '@/components/ui/Button';
import ServiceBody from '@/sections/services/ServiceBody';
import ProcessSteps from '@/sections/shared/ProcessSteps';
import FinalCTA from '@/sections/shared/FinalCTA';
import NotFound from '@/pages/NotFound';
// import { getServiceBySlug } from '@/data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  useDocumentTitle(service?.title);

  if (!service) return <NotFound />;

  return (
    <>
      <PageHeader eyebrow={`Service ${service.number}`} title={service.title} description={service.short}>
        <Button to="/contact">Get a Quote</Button>
      </PageHeader>
      <ServiceBody service={service} />
      <ProcessSteps />
      <FinalCTA />
    </>
  );
}
