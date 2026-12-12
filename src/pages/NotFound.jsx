import useDocumentTitle from '@/hooks/useDocumentTitle';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="flex min-h-screen items-center bg-grid pt-20">
      <Container className="text-center">
        <p className="font-display text-8xl font-bold text-accent md:text-[10rem]">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold md:text-5xl">
          This page went off-script.
        </h1>
        <p className="mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
        <Button to="/" className="mt-8">
          Back to Home
        </Button>
      </Container>
    </section>
  );
}
