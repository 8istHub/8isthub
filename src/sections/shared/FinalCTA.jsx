import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { site } from '@/data/site';

export default function FinalCTA() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center justify-center overflow-hidden bg-[#090909] px-5 py-24 sm:px-8">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/img.webp')" }}
      />

      {/* Radial Vignette Overlay (illuminated center, darker edges for contrast) */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(9,9,9,0.35)_0%,rgba(9,9,9,0.72)_60%,rgba(9,9,9,0.92)_100%)]" />

      {/* Center Warm Spotlight Behind Text */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.22)_0%,rgba(230,57,34,0.14)_45%,transparent_75%)] blur-[70px]" />

      <Container className="relative z-10 max-w-6xl !px-0">
        <Reveal>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#FF6B00] sm:text-sm">
              Stop playing small
            </p>

            <h2 className="mt-6 font-display text-5xl font-medium leading-[1.08] tracking-tight text-[#F5F2ED] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl lg:text-8xl">
              Ready to go
              <br />
              <span className="text-[#E63922] drop-shadow-[0_0_35px_rgba(230,57,34,0.45)]">
                viral?
              </span>
            </h2>

           

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button to="/contact">
                Book Your Strategy Call
              </Button>

              
            </div>

          </div>
        </Reveal>
      </Container>
    </section>
  );
}