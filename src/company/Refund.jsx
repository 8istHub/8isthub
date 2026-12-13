import LegalPageLayout, {
  ContactCard,
  LEGAL_DETAILS,
  PolicySection,
} from "./LegalPageLayout";

const cancellationStages = [
  {
    stage: "Strategy, research or scripting started, nothing delivered",
    outcome: "Advance minus 25% for work done",
  },
  {
    stage: "First drafts or edits delivered",
    outcome: "No refund of the advance; nothing more is owed",
  },
  {
    stage: "Final deliverables approved or published",
    outcome: "No refund; full project fee is payable",
  },
];

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund & Cancellation Policy"
      subtitle="Because our work is custom-made for each brand and starts as soon as a project is confirmed, refunds depend on how much work has already been done. This policy applies to all services booked through our website, social media, WhatsApp or email."
    >
      <PolicySection number="1" title="Cancelling before work starts">
        <p>
          If you cancel in writing within 48 hours of paying the advance, and
          before we have started any work (calls, research, scripts, creator
          outreach), you get a full refund of the advance.
        </p>
      </PolicySection>

      <PolicySection number="2" title="Cancelling after work starts">
        <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-wider text-white">
                <th className="px-4 py-3.5 sm:px-6">Stage when you cancel</th>
                <th className="px-4 py-3.5 sm:px-6">What you get back</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {cancellationStages.map((row) => (
                <tr key={row.stage} className="align-top">
                  <td className="px-4 py-3.5 text-neutral-300 sm:px-6">
                    {row.stage}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-white sm:px-6">
                    {row.outcome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PolicySection>

      <PolicySection number="3" title="Monthly retainers">
        <p>
          Retainers are paid in advance each month and can be cancelled with 15
          days&rsquo; written notice. No refund is given for a month that has
          already started. Work for that month will still be delivered.
        </p>
      </PolicySection>

      <PolicySection number="4" title="Influencer and celebrity fees">
        <p>
          Once a creator or celebrity has been confirmed and paid, or has
          started creating content, that fee cannot be refunded. If a creator
          fails to deliver as agreed, we will replace them with a similar
          creator at no extra cost, or refund that creator&rsquo;s fee.
        </p>
      </PolicySection>

      <PolicySection number="5" title="Ad spend">
        <p>
          Money spent on ads on Meta, Google or other platforms is paid to
          those platforms and cannot be refunded by {LEGAL_DETAILS.brandName}.
          Unused ad budget held by us will be returned.
        </p>
      </PolicySection>

      <PolicySection number="6" title="Not happy with the work?">
        <p>
          Tell us within 7 days of delivery. We will revise the work within the
          agreed revision rounds. Refunds are not given for differences in
          personal taste once a deliverable matches the approved brief.
        </p>
      </PolicySection>

      <PolicySection number="7" title="How refunds are paid">
        <p>
          Approved refunds are sent to the original payment method or bank
          account within 7–10 working days. GST already filed and payment
          gateway charges may be deducted where the law allows.
        </p>
      </PolicySection>

      <PolicySection number="8" title="How to request a cancellation or refund">
        <p>
          Email{" "}
          <a
            href={`mailto:${LEGAL_DETAILS.email}`}
            className="font-medium text-[#FF6B00] hover:underline"
          >
            {LEGAL_DETAILS.email}
          </a>{" "}
          with your name, brand name, invoice number and reason. We will
          confirm within 2 working days.
        </p>
        <ContactCard />
      </PolicySection>
    </LegalPageLayout>
  );
}