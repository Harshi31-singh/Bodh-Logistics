import Seo from '@/components/site/seo';
import PageHero from '@/components/site/pagehero';

const SECTIONS = [
  {
    title: 'Scope of service',
    body: 'Bodh Logistics provides purchasing assistance, factory sourcing coordination and international freight coordination. Each engagement is defined by the quotation you approve. Quotations state the scope, and anything not listed in an approved quotation is not part of that engagement.',
  },
  {
    title: 'Quotations and approvals',
    body: 'No purchase, procurement or booking is initiated before an approved quotation is in place. Quotations may be time-limited, and prices can change where a seller, supplier or carrier changes its terms before approval.',
  },
  {
    title: 'Customer responsibilities',
    body: 'You are responsible for the accuracy of the information you submit: product links, sizes, colours, specifications, quantities, cargo descriptions, weights and dimensions. Incorrect information can affect pricing, compliance and delivery, and may require re-quotation.',
  },
  {
    title: 'Prohibited and restricted goods',
    body: 'We do not coordinate the purchase or movement of goods that are prohibited or restricted by Indian export rules or by the destination country. We may decline a request where documentation, licensing or compliance cannot be established.',
  },
  {
    title: 'Third-party sellers and suppliers',
    body: 'Products are purchased from independent sellers and manufacturers. Bodh Logistics coordinates the transaction and the movement, but does not manufacture the goods and does not provide manufacturer warranties. Product warranties, where offered, remain with the seller or manufacturer.',
  },
  {
    title: 'Transit times and delays',
    body: 'Transit times are estimates based on the route and mode quoted. Customs clearance, weather, carrier capacity and documentation checks can extend them. Milestones are recorded as events occur, not predicted in advance.',
  },
  {
    title: 'Payments, duties and taxes',
    body: 'Import duties, taxes and destination charges are the responsibility of the consignee unless a quotation explicitly includes them. Payment terms are stated on the invoice issued for an approved scope.',
  },
  {
    title: 'Liability',
    body: 'Liability for loss or damage is limited to the terms stated in the applicable quotation, invoice and carrier conditions. Goods are not insured unless insurance is expressly agreed and charged for in writing.',
  },
  {
    title: 'Governing law',
    body: 'These terms are governed by the laws of India. Formal company registration details and jurisdiction will be published once confirmed by the business.',
  },
];

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions | Bodh Logistics"
        description="The terms that govern purchasing assistance, factory sourcing coordination and freight coordination with Bodh Logistics."
        path="/terms"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ]}
      />

      <PageHero
        breadcrumb="Terms & Conditions"
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The operating terms that apply to purchasing, sourcing and freight engagements with Bodh Logistics."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-bodh max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-navy/40">
            Working terms · to be finalised with company registration details
          </p>
          <div className="mt-10 space-y-9">
            {SECTIONS.map((section, index) => (
              <div key={section.title}>
                <h2 className="flex items-baseline gap-3 font-heading text-lg font-semibold text-brand-navy">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-brand-orange">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </h2>
                <p className="mt-3 pl-8 text-[14px] leading-[1.75] text-brand-ink/70">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}