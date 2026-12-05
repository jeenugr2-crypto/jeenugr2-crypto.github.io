export const metadata = {
  title: 'Book a demo | Pragyan Academy',
  description: 'Choose a time and pay ₹49 to confirm a 30-minute Pragyan Academy demo.',
  alternates: { canonical: '/book-demo.html' },
};

export default function BookDemo() {
  return <><header className="nav"><div className="container nav__inner"><a href="/" className="brand"><img src="/logo.jpg" alt="" className="brand__mark"/><span className="brand__text"><span className="brand__name">Pragyan Academy</span><span className="brand__tag">Maths · Made Joyful</span></span></a><a href="/" className="btn btn--outline btn--sm">Back to website</a></div></header>
    <main className="cal-booking"><div className="container"><div className="cal-booking__intro"><span className="eyebrow">Choose a time · Pay to book</span><h1 className="h2">Book your 30-minute Maths demo.</h1><p>Open the Cal ID booking page, select an available time, and pay ₹49 through Razorpay to confirm your booking.</p><p>Use an email address you can access. Add your child’s grade, board, subject and learning goals to the booking notes so the session can be prepared.</p></div><div className="cal-booking__action"><a className="btn btn--primary btn--lg" href="https://cal.id/pragyan-academy/demo-1-1">Choose a time and pay ₹49</a></div><p className="cal-booking__help">Charged but unable to book or missing your meeting link? Please do not pay again. Send your Razorpay payment ID and chosen time through <a href="https://wa.me/917568540848">WhatsApp</a>.</p></div></main></>;
}
