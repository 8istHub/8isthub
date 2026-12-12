import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SideRays from '@/components/ui/SideRays'; // Adjust casing if your file is SideRays.jsx

/** Hero block used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden bg-[#050505] pb-16 pt-36 md:pb-24 md:pt-44">
      {/* Top-right SideRays glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <SideRays
          rayColor1="#ff6b00"
          rayColor2="#e63922"
          origin="top-right"
          speed={2.5}
          intensity={1.8}
          spread={2.8}
          density={4.5}
          followMouse={true}
          blend={0.6}
          sharpness={0.5}
          tilt={0}
          falloff={0.85}
          glow={1.2}
          saturation={1}
          dust={0.07}
          mouseInfluence={0.53}
          intro={true}
          lightMode={false}
          opacity={1}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          {eyebrow && (
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-accent">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-5xl font-extrabold leading-[1] tracking-tight md:text-7xl">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-lg text-muted">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </Container>
    </section>
  );
}