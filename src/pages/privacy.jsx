import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';

const SECTIONS = [
  {
    title: 'Information we collect',
    body: 'We collect the details you submit through our enquiry and request forms — name, email, phone, company, destination and the product or cargo information needed to quote. Files you upload are stored privately and used only to assess your request.',
  },
  {
    title: 'How we use it',
    body: 'Your information is used to review your requirement, prepare quotations, coordinate purchases, procurement and shipments, and keep you updated. We do not sell your data or add you to unrelated marketing lists.',
  },
  {
    title: 'Account data',
    body: 'If you create an account, your requests, quotations, shipments and documents are linked to that account. You are responsible for keeping your login credentials secure and for telling us if you believe access has been compromised.',
  },
  {
    title: 'Sharing with third parties',
    body: 'We share the minimum information required with the parties involved in fulfilling your request — for example a seller, manufacturer, transporter or customs agent relevant to your shipment. We do not share more than the specific movement requires.',
  },
  {
    title: 'Retention',
    body: 'Request, quotation and shipment records are retained for operational, accounting and dispute-resolution purposes. Uploaded documents are retained only as long as needed for the service they support, unless a longer period is required by law.',
  },
  {
    title: 'Your choices',
    body: 'You can ask us to correct inaccurate profile information or to delete an account that is no longer needed. Some records may be retained where we have a legal or accounting obligation.',
  },
  {
    title: 'Contact',
    body: 'Questions about this policy can be sent through the contact page. This policy is a working document and will be updated as Bodh Logistics confirms registration details and formal policies.',
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Bodh Logistics"
        description="How Bodh Logistics collects, uses, shares and retains the information you submit through enquiry, request and account forms."
        path="/privacy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
      />

      <PageHero
        breadcrumb="Privacy Policy"
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Bodh Logistics handles the information you share when you enquire, request, quote or ship."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-bodh max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-navy/40">
            Last updated · on publication of verified company details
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