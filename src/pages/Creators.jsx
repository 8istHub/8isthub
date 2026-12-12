import useDocumentTitle from '@/hooks/useDocumentTitle';
import PageHeader from '@/components/common/PageHeader';
import Container from '@/components/ui/Container';
import CreatorPerks from '@/sections/creators/CreatorPerks';
import CreatorForm from '@/sections/creators/CreatorForm';

export default function Creators() {
  useDocumentTitle('For Creators');

  return (
    <>
      <PageHeader
        eyebrow="For creators"
        title="Create. We handle the rest."
        description="Join our network for brand collaborations, or let us manage your page, scripts and edits."
      />
      <CreatorPerks />
      <section className="py-24 md:py-32">
        <Container>
          <CreatorForm />
        </Container>
      </section>
    </>
  );
}
