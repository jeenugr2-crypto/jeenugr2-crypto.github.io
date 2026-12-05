export const metadata = {
  title: 'Book a free first connect | Pragyan Academy',
  description: 'Choose a calendar time for a free first connect or demo with Pragyan Academy.',
  alternates: { canonical: '/book-demo.html' },
};

export default function BookDemo() {
  return <><header className="nav"><div className="container nav__inner"><a href="/" className="brand"><img src="/logo.jpg" alt="" className="brand__mark"/><span className="brand__text"><span className="brand__name">Pragyan Academy</span><span className="brand__tag">Maths · Made Joyful</span></span></a><a href="/" className="btn btn--outline btn--sm">Back to website</a></div></header>
    <main className="cal-booking"><div className="container"><div className="cal-booking__intro"><span className="eyebrow">Book directly in the calendar</span><h1 className="h2">Start with a free first connect or demo.</h1><p>Choose an available time in the calendar. Your first introductory connect or demo is free.</p><p>Add your child’s grade, board, subject and learning goals to the booking notes so the session can be prepared.</p></div><div className="cal-booking__action"><a className="btn btn--primary btn--lg" href="https://cal.id/pragyan-academy/demo-1-1">Choose a time — free</a></div><p className="cal-booking__help">Questions before booking? <a href="https://wa.me/917568540848">Message us on WhatsApp</a>.</p></div></main></>;
}
