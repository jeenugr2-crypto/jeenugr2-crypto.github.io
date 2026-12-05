import { AnalyticsSettingsButton } from '../../components/AnalyticsConsent';

export const metadata = {
  title: 'Privacy policy | Pragyan Academy',
  alternates: { canonical: '/policies/privacy/' },
};

export default function Privacy() {
  return <>
    <span className="eyebrow">Effective December 5, 2026</span>
    <h1 className="h2">Privacy policy</h1>
    <p>Pragyan Academy uses information parents choose to provide to answer enquiries, arrange a free first connect or demo, schedule classes and provide tutoring. This can include a parent’s name, email address and phone number, and—if the parent includes them in the booking notes—the student’s grade, board, subject and learning needs.</p>
    <h2>Calendar bookings and communication</h2>
    <p>Bookings are made through Cal ID, which processes the details entered in its calendar form under its own privacy terms. If you contact us by WhatsApp or email, those services also process your message and contact details under their own terms. Please avoid including sensitive information about a student in booking notes or messages.</p>
    <h2>How we use information</h2>
    <p>We use booking and enquiry details to reply to families, prepare for the requested session, manage schedules and provide tutoring. We do not sell this information or use it to target advertising to children.</p>
    <h2>Children’s information</h2>
    <p>Parents or guardians should make bookings and contact us on a student’s behalf. We use information about a student only for the requested enquiry, session preparation and tutoring.</p>
    <h2>Storage and requests</h2>
    <p>Cal ID and the communication services you choose may retain information under their own policies. Pragyan Academy keeps enquiry and tutoring information while it is needed to respond, provide services and maintain relevant records. To ask a question or request access, correction or deletion of information held by us, email <a href="mailto:gaurmansee164@gmail.com">gaurmansee164@gmail.com</a>.</p>
    <h2>Website analytics</h2>
    <p>If you allow analytics, this site uses Google Analytics 4 to measure page visits and general site usage. The Google tag may use cookies or similar technologies and sends usage information to Google to provide reports. We have disabled Google Signals and ad personalisation. Analytics does not load unless you select “Allow analytics” in the site notice. You can change your choice below.</p>
    <AnalyticsSettingsButton />
  </>;
}
