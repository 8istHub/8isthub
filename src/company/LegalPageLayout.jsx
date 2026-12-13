import { Link, NavLink } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";

// Centralize your bracketed details here so every policy page updates automatically
export const LEGAL_DETAILS = {
  brandName: "8ist hub",
  legalName: "[Legal name]", // e.g. "8ist Hub Media Pvt. Ltd." or Proprietorship name
  address: "[Address]", // e.g. "New Delhi, Delhi, India"
  email: site?.email || "8isthub@gmail.com",
  phone: "[Phone]", // e.g. "+91 98765 43210"
  website: site?.url || "https://8isthub.com",
  grievanceOfficer: "[Name]", // Grievance Officer full name
  lastUpdated: "December 12, 2026",
};

const policyNav = [
  { label: "Terms of Service", to: "/terms-of-use" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Refund & Cancellation", to: "/refund-policy" },
];

export default function LegalPageLayout({
  title = "Legal & Policies",
  subtitle = "Review our Terms of Service, Privacy Policy, and Refund & Cancellation Policy.",
  children,
}) {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090909] px-5 pb-24 pt-28 text-[#F5F2ED] sm:px-8 md:px-10 md:pt-36">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[480px] w-[480px] rounded-full bg-[#E63922]/10 blur-[150px]" />

      <div className="mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 transition hover:text-[#FF6B00]"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>

        {/* Page Header */}
        <div className="mt-6 border-b border-white/10 pb-8 md:pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
            <ShieldCheck size={13} />
            Legal &amp; Compliance
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              {subtitle}
            </p>
          )}

          <p className="mt-4 text-xs font-medium text-neutral-500">
            Last updated:{" "}
            <span className="text-neutral-300">{LEGAL_DETAILS.lastUpdated}</span>
          </p>

          {/* Policy Switcher Tabs */}
          <nav
            aria-label="Legal policies"
            className="mt-6 flex flex-wrap gap-2"
          >
            {policyNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "border-[#E63922] bg-[#E63922] text-white"
                      : "border-white/10 bg-white/[0.03] text-neutral-300 hover:border-white/25 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Policy Body (or index cards if visited directly at /legal) */}
        <div className="mt-10 space-y-10 text-sm leading-7 text-neutral-300 sm:text-base sm:leading-8">
          {children || (
            <div className="grid gap-4 sm:grid-cols-3">
              {policyNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#E63922] hover:bg-white/[0.06]"
                >
                  <h2 className="font-display text-lg font-semibold text-white">
                    {item.label}
                  </h2>
                  <p className="mt-2 text-xs text-neutral-400">
                    Read the full {item.label.toLowerCase()} for{" "}
                    {LEGAL_DETAILS.brandName}.
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function PolicySection({ number, title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {number ? `${number}. ${title}` : title}
      </h2>
      <div className="space-y-3 text-neutral-300">{children}</div>
    </section>
  );
}

export function PolicyList({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[#E63922]">
      {items.map((item, idx) => (
        <li key={idx} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ContactCard({ showOfficer = false }) {
  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-neutral-300">
      {showOfficer && (
        <p className="font-semibold text-white">
          Grievance Officer: {LEGAL_DETAILS.grievanceOfficer}
        </p>
      )}
      <p className="font-semibold text-white">
        {LEGAL_DETAILS.brandName}
      </p>
      {/* <p className="mt-1 text-neutral-400">{LEGAL_DETAILS.address}</p> */}
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm">
        <a
          href={`mailto:${LEGAL_DETAILS.email}`}
          className="text-[#FF6B00] hover:underline"
        >
          {LEGAL_DETAILS.email}
        </a>
        {/* <span className="text-neutral-400">{LEGAL_DETAILS.phone}</span> */}
      </div>
    </div>
  );
}