import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using the 8ist Hub website and services—including celebrity collaborations, creative marketing, influencer marketing, creative direction, and website production—you agree to be bound by these Terms of Use.",
  },
  {
    title: "2. Services & Project Scope",
    body: "All deliverables, campaign timelines, talent usage rights, revision rounds, and payment schedules are governed by individual Statements of Work (SOW) or service agreements signed between 8ist Hub and the client or creator.",
  },
  {
    title: "3. Intellectual Property & Licensing",
    body: "All branding, copy, visuals, and code on this website belong to 8ist Hub unless otherwise credited. Ownership and usage licenses for client campaign assets, scripts, edits, and web builds transfer upon full payment as outlined in the project agreement.",
  },
  {
    title: "4. Creator & Brand Responsibilities",
    body: "Clients and creators agree to provide accurate brief details, necessary brand assets, and timely approvals. Delays in feedback or asset delivery may shift scheduled launch dates.",
  },
  {
    title: "5. Limitation of Liability",
    body: "8ist Hub is not liable for indirect, incidental, or consequential damages arising from the use of our website or third-party social media platforms, algorithm changes, or platform outages.",
  },
];

export default function TermsOfUse() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090909] px-5 pb-24 pt-28 text-[#F5F2ED] md:px-10 md:pt-36">
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[460px] w-[460px] rounded-full bg-[#E63922]/10 blur-[150px]" />

      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E63922]">
          Legal
        </p>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Terms of Use
        </h1>

        <p className="mt-4 text-sm text-neutral-400">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-8 border-t border-white/10 pt-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-xl font-semibold text-white">
                {section.title}
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-neutral-400 md:text-base">
                {section.body}
              </p>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Questions about these terms?
            </h2>
            <p className="mt-2 text-sm leading-7 text-neutral-400">
              Reach out to us at{" "}
              <a
                href="mailto:hello@8isthub.com"
                className="text-[#FF6B00] underline-offset-4 hover:underline"
              >
                hello@8isthub.com
              </a>{" "}
              or visit our{" "}
              <Link
                to="/contact"
                className="text-[#FF6B00] underline-offset-4 hover:underline"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}