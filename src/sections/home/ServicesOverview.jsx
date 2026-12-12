import { ArrowUpRight, CornerDownRight, Sparkles } from "lucide-react";
import { services } from "@/data/services";

const themeMap = {
  red: {
    card: "bg-[#E63922] text-white",
    muted: "text-white/80",
    button: "bg-white text-[#E63922]",
  },
  orange: {
    card: "bg-[#FF6B00] text-[#090909]",
    muted: "text-[#090909]/80",
    button: "bg-[#090909] text-white",
  },
  cream: {
    card: "bg-[#fff] text-[#090909]",
    muted: "text-[#090909]/70",
    button: "bg-[#090909] text-[#F5F2ED]",
  },
  dark: {
    card: "bg-[#090909] text-[#F5F2ED]",
    muted: "text-[#F5F2ED]/70",
    button: "bg-[#FF6B00] text-[#090909]",
  },
};

function ServiceCard({ service, index }) {
  const theme = themeMap[service.theme] || themeMap.dark;

  return (
    <div
      className="service-sticky-card sticky mb-8"
      style={{ top: `calc(76px + ${index * 50}px)`, zIndex: index + 1 }}
    >
      <article
        className={`relative overflow-hidden rounded-[24px] md:rounded-[32px] ${theme.card}`}
      >
        <div
          className={`flex min-h-[540px] flex-col ${
            index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          <div className="relative w-full p-4 md:w-1/2 md:p-6">
            <div className="relative h-[260px] overflow-hidden rounded-2xl md:h-full md:min-h-[490px]">
              <img
                src={service.image}
                alt={service.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10" />
              
            </div>
          </div>

          <div className="flex w-full flex-col justify-center p-6 pt-3 md:w-1/2 md:p-12 lg:p-16">
            <h3 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              {service.title}
            </h3>

            <p className={`mt-5 max-w-lg text-sm leading-7 md:text-base ${theme.muted}`}>
              {service.description}
            </p>

            <ul className="mt-7 space-y-3">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-sm font-medium"
                >
                  <CornerDownRight size={15} className="shrink-0 opacity-75" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href={service.link}
                className={`group inline-flex items-center gap-5 rounded-full px-6 py-3.5 text-xs font-semibold transition-all duration-300 hover:gap-8 ${theme.button}`}
              >
                {service.cta}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ServicesShowcase() {
  return (
    <section className="min-h-screen overflow-clip bg-[#FFF3EF] px-4 py-20 text-[#171717] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto mb-16 max-w-4xl text-center md:mb-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2">
            <Sparkles size={13} />
            <span className="text-[10px] font-semibold tracking-[0.2em]">
              Services
            </span>
          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            What we Offer?
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-black/55 md:text-base">
            From building powerful brand connections to creating content that
            stands out, we help creators and brands turn their potential into
            impact.
          </p>
        </div>

        <div className="relative mx-auto max-w-7xl pb-24">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id ?? index}
              service={service}
              index={index}
            />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-black/40">
            ONE AGENCY. MULTIPLE POSSIBILITIES.
          </p>
        </div>
      </div>
    </section>
  );
}