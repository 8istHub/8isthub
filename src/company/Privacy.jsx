import LegalPageLayout, {
  ContactCard,
  LEGAL_DETAILS,
  PolicyList,
  PolicySection,
} from "./LegalPageLayout";

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle={`${LEGAL_DETAILS.brandName}, operated by ${LEGAL_DETAILS.legalName}, respects your privacy. This policy explains what personal data we collect through our website ${LEGAL_DETAILS.website}, our social media pages and our client work, how we use it, and the choices you have. It follows India's Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.`}
    >
      <PolicySection number="1" title="Who this policy covers">
        <PolicyList
          items={[
            `Website visitors who browse ${LEGAL_DETAILS.website}`,
            "Brands and clients who contact us or hire us",
            "Creators and influencers who apply to work with us or join our campaigns",
          ]}
        />
      </PolicySection>

      <PolicySection number="2" title="What we collect">
        <h3 className="text-base font-semibold text-white">
          Information you give us
        </h3>
        <PolicyList
          items={[
            "Name, email, phone or WhatsApp number, company name and city, when you fill a contact or enquiry form, book a call, or message us",
            "Project details, budget range and brand information you share with us",
            "For creators: social media handles, follower and engagement numbers, rate cards, portfolio links and payment details for payouts",
            "Social media or ad account access, only when a client chooses to give it for a project",
          ]}
        />

        <h3 className="pt-2 text-base font-semibold text-white">
          Information collected automatically
        </h3>
        <PolicyList
          items={[
            "Device type, browser, IP address, pages visited and time spent on our website",
            "Cookies and similar tools used by our website and analytics services (see section 6)",
          ]}
        />
        <p>
          We do not knowingly collect data from anyone under 18. Creators under
          18 can work with us only with a parent&rsquo;s or guardian&rsquo;s
          written consent.
        </p>
      </PolicySection>

      <PolicySection number="3" title="How we use your information">
        <PolicyList
          items={[
            "To reply to your enquiry and send quotes or proposals",
            "To deliver the services you hire us for, including managing your social media or ad accounts",
            "To shortlist and contact creators for brand campaigns",
            "To send invoices, process payments and keep business and tax records",
            "To understand how visitors use our website and improve it",
            "To send updates or offers, only if you agreed to receive them. You can opt out anytime.",
          ]}
        />
        <p>
          We do not sell your personal data, and we do not use it for any
          purpose you have not been told about.
        </p>
      </PolicySection>

      <PolicySection number="4" title="Who we share it with">
        <p>We share data only when needed to do our work:</p>
        <PolicyList
          items={[
            "Creators and partners: a brand's campaign brief may be shared with selected creators, and a creator's profile may be shared with the brand considering them",
            "Service providers: website hosting, forms, email, cloud storage, analytics and payment services that help us run the business. They may use the data only to provide their service to us.",
            "Platforms: Instagram, Facebook, YouTube, Google and others, when we post or run ads for a client",
            "Legal reasons: when the law, a court or a government authority requires it, or to protect our legal rights",
          ]}
        />
      </PolicySection>

      <PolicySection number="5" title="How we protect your data">
        <p>
          We use secure (HTTPS) connections on our website, limit access to
          people who need it, and store login details for client accounts
          securely. Client account access is removed or handed back when a
          project ends. No method is 100% secure, but we take reasonable steps
          to protect your information.
        </p>
      </PolicySection>

      <PolicySection number="6" title="Cookies and analytics">
        <p>
          Our website may use cookies and tools such as Google Analytics and
          the Meta Pixel to count visits, see which pages are popular, and
          measure our own ads. You can block or delete cookies in your browser
          settings. Some parts of the website may not work fully without them.
        </p>
      </PolicySection>

      <PolicySection number="7" title="How long we keep data">
        <PolicyList
          items={[
            "Enquiries that do not become projects: up to 12 months",
            "Client and creator project records: for the length of the work, and afterwards as long as tax and accounting law requires",
            "Marketing contacts: until you unsubscribe",
          ]}
        />
      </PolicySection>

      <PolicySection number="8" title="Your rights">
        <p>Under Indian law, you can ask us to:</p>
        <PolicyList
          items={[
            "Tell you what personal data we hold about you",
            "Correct or update wrong information",
            "Delete your data, where we are not required by law to keep it",
            "Stop using your data for marketing, or withdraw consent you gave earlier",
          ]}
        />
        <p>
          Email{" "}
          <a
            href={`mailto:${LEGAL_DETAILS.email}`}
            className="font-medium text-[#FF6B00] hover:underline"
          >
            {LEGAL_DETAILS.email}
          </a>{" "}
          with your request. We will reply within 30 days.
        </p>
      </PolicySection>

      <PolicySection number="9" title="Links to other websites">
        <p>
          Our website may link to Instagram, YouTube, WhatsApp and other sites.
          Their own privacy policies apply when you visit them.
        </p>
      </PolicySection>

      <PolicySection number="10" title="Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version will
          always be on this page with its date.
        </p>
      </PolicySection>

      <PolicySection number="11" title="Contact and grievance officer">
        <p>
          For any privacy question or complaint, contact our Grievance Officer:
        </p>
        <ContactCard showOfficer />
      </PolicySection>
    </LegalPageLayout>
  );
}