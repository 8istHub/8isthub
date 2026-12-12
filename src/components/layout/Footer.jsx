import { Link } from 'react-router-dom';

import Logo from '@/components/common/Logo';
import TechText from '@/components/common/TechText';
import { services } from '@/data/services';
import { site } from '@/data/site';

const companyLinks = [
  { label: 'Contact', to: '/contact' },
  { label: 'Terms of Use', to: '/terms-of-use' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Refund Policy', to: '/refund-policy' },
];

export default function Footer() {
  return (
    <footer className="relative min-h-screen overflow-hidden bg-black text-white lg:h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1800px] flex-col justify-between px-6 py-8 md:px-10 md:py-10 lg:h-full lg:min-h-0 lg:px-14">
        {/* Top Interactive Wordmark - fills remaining height above footer */}
        <div className="relative flex min-h-[200px] w-full flex-1 items-center justify-center">
          <TechText
            text="8ISTHUB"
            fontWeight={700}
            fontSize={260}
            letterSpacing={-0.05}
            color="#ffffff"
            accentColor="#f47a42"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
          />
        </div>

        {/* Bottom footer content */}
        <div className="shrink-0">
          <div className="grid gap-10 border-t border-white/10 pt-8 md:grid-cols-12 md:gap-8 md:border-t-0 md:pt-0">
            {/* Logo and social links - Left */}
            <div className="flex flex-col items-start md:col-span-4">
              <Logo />

              {/* <div className="mt-6 flex flex-wrap items-center gap-5">
                {site.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="text-white transition duration-300 hover:-translate-y-1 hover:text-accent"
                  >
                    <Icon size={21} />
                  </a>
                ))}
              </div> */}
            </div>

            {/* Footer links - Right */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
              {/* Services */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                  Services
                </h3>

                <ul className="mt-5 space-y-3">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-sm text-white/50 transition hover:text-accent"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                  Company
                </h3>

                <ul className="mt-5 space-y-3">
                  {companyLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-white/50 transition hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                  Contact
                </h3>

                <div className="mt-5 space-y-3 text-sm text-white/50">
                  <a
                    href={`mailto:${site.email}`}
                    className="block break-all transition hover:text-accent"
                  >
                    {site.email}
                  </a>

                  <p>{site.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/40 sm:flex-row">
            <p>© {new Date().getFullYear()} 8ist Hub. All rights reserved.</p>

            <p>Made for creators and the brands that love them.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}