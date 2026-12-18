import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";

export const metadata: Metadata = {
  title: "Hotel Answering Service | Guest Squad (Test Page)",
  robots: { index: false, follow: false },
};

const CAPABILITIES = [
  "Live phone answering in your hotel's name, 24 hours a day, 7 days a week",
  "Reservation inquiries — rate questions, availability checks, booking requests",
  "Guest questions about check-in, amenities, local directions and property policies",
  "After-hours coverage when your front desk or reservations team is unavailable",
  "Escalation handling — urgent issues transferred to your on-call contact immediately",
  "OTA message management — Booking.com, Expedia and Airbnb inbox responses",
];

const FAQS = [
  {
    q: "How do agents know the details of my property?",
    a: "Before coverage begins, we build a property brief from information you provide — room types, rates, policies, local directions, amenities and escalation contacts. Agents consult this brief on every call and are trained specifically on your property before going live.",
  },
  {
    q: "What happens if a caller needs to speak to someone at the property?",
    a: "Agents follow your escalation instructions. For urgent matters — maintenance issues, medical situations, specific guest requests — they transfer or contact your designated on-call person according to the procedure you specify.",
  },
  {
    q: "Can Guest Squad take actual reservations, or just answer questions?",
    a: "Yes. Agents can take reservations directly into your property management system if access is provided, or record reservation details for your team to process, depending on your preferred setup.",
  },
  {
    q: "Is there a minimum contract length?",
    a: "Guest Squad offers a pilot period for new clients so you can verify service quality before committing to a longer arrangement. Pilot terms are discussed during the initial coverage review.",
  },
  {
    q: "What information is recorded from each call?",
    a: "Every call is logged with the caller's name, contact number, reason for the call, the agent's response, and any follow-up action required. You receive a full handover log for each coverage period.",
  },
];

export default function AiRenderTestPage() {
  return (
    <>
      {/* Dev notice */}
      <div className="bg-surface border-b border-line py-2 text-center text-xs text-ink-muted">
        AI Router Test Page — not indexed, not in navigation
      </div>

      <Section>
        <SectionHeading
          eyebrow="Hotel Answering Service"
          title="24/7 live phone answering for hotels and boutique properties."
          description="Guest Squad answers calls under your property's name, following your brief, handling guest inquiries and reservations around the clock."
        />
      </Section>

      <Section surface>
        <SectionHeading eyebrow="What we cover" title="Every guest interaction, handled." />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4 text-sm text-ink-soft">
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Example scenario"
          title="A hotel that closes at 10 pm."
          description="From 10 pm onwards, incoming calls are forwarded to Guest Squad. A trained agent answers using the hotel's name, consults the property brief, and either takes a reservation, answers the guest's question, or escalates to the on-call manager if the situation requires it. The front desk team arrives in the morning to a full handover log."
        />
      </Section>

      <Section surface>
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="mt-8">
          <FaqAccordion items={FAQS} />
        </div>
      </Section>
    </>
  );
}
