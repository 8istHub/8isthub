import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit an inquiry on our website, we collect the contact and project details you voluntarily provide—including your name, email address, WhatsApp number, role (Creator or Brand), and selected service interests.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information strictly to respond to project inquiries, prepare creative proposals, coordinate brand and creator collaborations, and deliver contracted services. We never sell, rent, or trade your personal data.",
  },
  {
    title: "3. Third-Party Processors",
    body: "We use trusted third-party tools (such as email delivery and cloud hosting providers) solely to transmit and store inquiries securely. These providers are bound by confidentiality and data-protection obligations.",
  },
  {
    title: "4. Data Retention & Security",
    body: "We retain inquiry records only as long as necessary to fulfill your request, manage ongoing collaborations, or meet legal and accounting obligations, using industry-standard access controls.",
  },
  {
    title: "5. Your Privacy Rights",
    body: "You may request access to, correction of, or permanent deletion of your personal details at any time by contacting our team.",
  },
];

export default function PrivacyPolicy() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090909] px-5 pb-24 pt-28 text-[#F5F2ED] md:px-10 md:pt-36">
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[460px] w-[460px] rounded-full bg-[#E63922]/10 blur-[150px]" />

      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E63922]">
          Legal
        </p>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Privacy Policy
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
              Data requests & inquiries
            </h2>
            <p className="mt-2 text-sm leading-7 text-neutral-400">
              Email{" "}
              <a
                href="mailto:hello@8isthub.com"
                className="text-[#FF6B00] underline-offset-4 hover:underline"
              >
                hello@8isthub.com
              </a>{" "}
              or reach out via our{" "}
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