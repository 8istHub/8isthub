import { Link } from "react-router-dom";
import LegalPageLayout, {
  ContactCard,
  LEGAL_DETAILS,
  PolicyList,
  PolicySection,
} from "./LegalPageLayout";

export default function TermsOfUse() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      subtitle={`These terms apply to every brand, business or individual ("Client") who hires ${LEGAL_DETAILS.brandName}, operated by ${LEGAL_DETAILS.legalName} ("${LEGAL_DETAILS.brandName}", "we", "us"), or uses our website ${LEGAL_DETAILS.website}. By signing a proposal, paying an invoice or using our website, the Client agrees to these terms.`}
    >
      <PolicySection number="1" title="Our services">
        <p>
          {LEGAL_DETAILS.brandName} is a creative and influencer marketing
          agency based in Delhi, India. We offer:
        </p>
        <PolicyList
          items={[
            "Creative marketing: script writing, video editing, social media management and analytics",
            "Influencer marketing: creator partnerships, UGC videos and influencer growth management",
            "Creative direction: ad concepts and ad copy",
            "Celebrity collaborations",
            "Website production with SEO",
          ]}
        />
        <p>
          The exact work, deliverables, timeline and price for each project are
          set out in a written proposal, quotation or agreement (the &ldquo;Scope
          of Work&rdquo;). If the Scope of Work and these terms differ, the
          Scope of Work applies.
        </p>
      </PolicySection>

      <PolicySection number="2" title="Getting started">
        <p>
          A project starts only after the Client approves the Scope of Work and
          pays the advance amount stated in it. Timelines begin from the date
          we receive the advance and all required inputs (brand assets, product
          samples, logins, briefs).
        </p>
      </PolicySection>

      <PolicySection number="3" title="Client responsibilities">
        <p>The Client agrees to:</p>
        <PolicyList
          items={[
            "Give accurate brand information, product claims and briefs",
            "Share feedback and approvals within 3 working days, so timelines are not delayed",
            "Provide only material (logos, images, music, footage) that the Client owns or has the right to use",
            "Make sure product claims given to us are true and comply with Indian law, including advertising and consumer protection rules",
            "Keep any account access shared with us secure, and tell us if it changes",
          ]}
        />
        <p>
          Delays in feedback, approvals or inputs from the Client may move
          delivery dates. They do not pause payment due dates.
        </p>
      </PolicySection>

      <PolicySection number="4" title="Approvals and revisions">
        <p>
          No content is published without the Client&rsquo;s approval. Each
          deliverable includes 2 rounds of revisions within the agreed brief.
          Further revisions, or changes to the original brief, may be charged
          separately. Content is treated as approved if the Client gives no
          feedback within 7 days of delivery.
        </p>
      </PolicySection>

      <PolicySection number="5" title="Influencer and celebrity campaigns">
        <PolicyList
          items={[
            "We shortlist creators based on audience fit, engagement and content quality. The Client approves the final list before outreach is confirmed.",
            "Creators and celebrities are independent third parties, not employees of 8ist hub. We manage the partnership but cannot control their personal conduct, posting delays caused by them, or platform decisions.",
            "All sponsored content will carry clear paid-partnership disclosures, as required by ASCI influencer guidelines and Indian consumer law. The Client agrees not to ask creators to hide or remove these.",
            "Creator and celebrity fees are separate from our agency fee unless the Scope of Work says otherwise.",
          ]}
        />
      </PolicySection>

      <PolicySection number="6" title="Results">
        <p>
          Social media reach, views, followers and sales depend on many factors
          outside our control, including platform algorithms and market
          conditions. We commit to doing the agreed work to a professional
          standard, but we do not guarantee specific numbers. We never use
          bought followers, fake engagement or bots.
        </p>
      </PolicySection>

      <PolicySection number="7" title="Fees and payment">
        <PolicyList
          items={[
            "Fees are as stated in the Scope of Work, in Indian Rupees (INR), plus GST where applicable.",
            "Standard terms: 50% advance before work begins, 50% on delivery. Monthly retainers are billed in advance at the start of each month.",
            "Invoices are due within 7 days. We may pause work on any account with unpaid invoices.",
            "Ad spend on platforms such as Meta or Google is paid by the Client and is separate from our fee.",
          ]}
        />
      </PolicySection>

      <PolicySection number="8" title="Ownership and usage rights">
        <PolicyList
          items={[
            "Once the Client pays in full, the Client owns the final approved deliverables made specifically for them.",
            "8ist hub keeps ownership of its own methods, templates, raw project files and working drafts, unless agreed otherwise.",
            "Usage rights for influencer and celebrity content (duration, platforms, use in paid ads) are fixed in the Scope of Work. Use beyond those rights needs a new agreement and may cost extra.",
            "We may show completed work in our portfolio and social media, unless the Client asks us in writing not to.",
          ]}
        />
      </PolicySection>

      <PolicySection number="9" title="Confidentiality">
        <p>
          Both sides will keep each other&rsquo;s private information
          confidential. This includes strategies, unreleased products, pricing
          and login details. We can sign a separate NDA on request.
        </p>
      </PolicySection>

      <PolicySection number="10" title="Limitation of liability">
        <p>
          To the extent allowed by law, {LEGAL_DETAILS.brandName} is not
          responsible for indirect losses such as lost profits, lost data or
          damage to reputation. This includes losses caused by third-party
          platforms (Instagram, YouTube, Meta, Google), creator conduct, or
          account actions taken by those platforms. Our total liability for any
          claim is limited to the fees the Client paid us for the project in
          question.
        </p>
      </PolicySection>

      <PolicySection number="11" title="Ending the agreement">
        <PolicyList
          items={[
            "Monthly retainers can be ended by either side with 15 days' written notice.",
            <>
              Project-based work can be cancelled as set out in our{" "}
              <Link
                to="/refund-policy"
                className="font-medium text-[#FF6B00] hover:underline"
              >
                Refund &amp; Cancellation Policy
              </Link>
              .
            </>,
            "We may end the agreement immediately if the Client breaks these terms, does not pay, or asks for content that is illegal, misleading or harmful.",
          ]}
        />
      </PolicySection>

      <PolicySection number="12" title="Changes to these terms">
        <p>
          We may update these terms from time to time. The latest version will
          always be on our website, with its date. Changes do not affect
          projects already signed unless both sides agree.
        </p>
      </PolicySection>

      <PolicySection number="13" title="Governing law">
        <p>
          These terms are governed by the laws of India. Any dispute will be
          handled by the courts of New Delhi.
        </p>
      </PolicySection>

      <PolicySection number="14" title="Contact">
        <ContactCard />
      </PolicySection>
    </LegalPageLayout>
  );
}