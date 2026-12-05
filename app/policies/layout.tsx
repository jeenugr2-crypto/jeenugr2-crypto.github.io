import Link from 'next/link';

export default function PolicyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>
    <header className="nav"><div className="container nav__inner">
      <Link href="/" className="brand"><img src="/logo.jpg" alt="" className="brand__mark" /><span className="brand__text"><span className="brand__name">Pragyan Academy</span><span className="brand__tag">Maths · Made Joyful</span></span></Link>
      <Link href="/" className="btn btn--outline btn--sm">Back to home</Link>
    </div></header>
    <main className="policy-page"><div className="container policy-page__inner">{children}</div></main>
    <footer className="footer"><div className="container footer__inner"><Link href="/">Pragyan Academy</Link><a href="mailto:gaurmansee164@gmail.com">gaurmansee164@gmail.com</a><a href="tel:+917568540848">+91 75685 40848</a></div></footer>
  </>;
}
