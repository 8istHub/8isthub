import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Project Deposits & Retainers",
    body: "Because our creative direction, talent booking, production, and website development teams allocate dedicated bandwidth upon onboarding, initial project deposits and monthly retainers are non-refundable once strategy, scripting, talent outreach, or production has commenced.",
  },
  {
    title: "2. Cancellations Before Kickoff",
    body: "If a project is canceled in writing before creative work, talent commitments, or third-party bookings begin, any unused balance—less administrative or discovery costs already incurred—will be refunded within 7–10 business days.",
  },
  {
    title: "3. Milestone-Based Deliverables",
    body: "For multi-stage campaigns and website production projects, billing is structured around approved milestones. Completed and client-approved milestones are non-refundable.",
  },
  {
    title: "4. Third-Party Talent & Ad Spend",
    body: "Fees paid toward celebrity appearances, creator deliverables, production crew, or paid media budgets are subject to the cancellation terms of the respective talent or platform and cannot be refunded once committed.",
  },
  {
    title: "5. Dispute Resolution",
    body: "If you have concerns regarding a deliverable or invoice, contact us within 7 days of delivery so our leads can review the scope and work toward a fair resolution.",
  },
];

export default function RefundPolicy() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090909] px-5 pb-24 pt-28 text-[#F5F2ED] md:px-10 md:pt-36">
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[460px] w-[460px] rounded-full bg-[#E63922]/10 blur-[150px]" />

      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E63922]">
          Legal
        </p>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Refund Policy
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
              Need billing assistance?
            </h2>
            <p className="mt-2 text-sm leading-7 text-neutral-400">
              Contact our team at{" "}
              <a
                href="mailto:hello@8isthub.com"
                className="text-[#FF6B00] underline-offset-4 hover:underline"
              >
                hello@8isthub.com
              </a>{" "}
              or submit a message on our{" "}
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