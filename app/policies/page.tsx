import Link from 'next/link';

export const metadata = { title: 'Policies and parent information | Pragyan Academy', alternates: { canonical: '/policies/' } };

const policies = [
  ['Privacy policy', '/policies/privacy/'],
  ['Terms and conditions', '/policies/terms/'],
  ['Refund and cancellation', '/policies/refunds/'],
  ['Pricing', '/policies/pricing/'],
  ['Contact', '/policies/contact/'],
];

export default function Policies() {
  return <><span className="eyebrow">Parent information</span><h1 className="h2">Policies and practical details</h1><p>Find information about privacy, terms, cancellations, pricing and how to contact Pragyan Academy.</p><div className="policy-list">{policies.map(([label, href]) => <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>)}</div></>;
}
