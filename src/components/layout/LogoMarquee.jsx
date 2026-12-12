import { BRAND_LOGOS } from "@/data/brandLogos";

export default function LogoMarquee({ logos = BRAND_LOGOS, speed = 28 }) {
  return (
    <section
      aria-label="Brand partners"
      className="relative w-full overflow-hidden bg-[#090909] py-8 sm:py-10"
    >
      <style>{`
        @keyframes logo-marquee-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-logo-marquee {
          animation: logo-marquee-scroll var(--marquee-duration, 28s) linear infinite;
        }
        .logo-marquee-wrapper:hover .animate-logo-marquee {
          animation-play-state: paused;
        }
      `}</style>

      {/* Left & Right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent sm:w-28" />

      {/* Seamless duplicated track */}
      <div
        className="logo-marquee-wrapper flex w-full overflow-hidden"
        style={{ "--marquee-duration": `${speed}s` }}
      >
        <div className="animate-logo-marquee flex w-max shrink-0 items-center will-change-transform">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="mx-7 flex h-10 w-28 shrink-0 items-center justify-center sm:mx-10 sm:h-12 sm:w-32"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain opacity-75 transition duration-300 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}