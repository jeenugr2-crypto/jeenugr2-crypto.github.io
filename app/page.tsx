import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const metadata = {
  title: 'Maths Coaching for CBSE, ICSE & IGCSE | Pragyan Academy',
  description: 'Online Maths coaching for Grades 1–12 across CBSE, ICSE and IGCSE, with groups of up to 3 students per teacher and 45-minute classes.',
  authors: [{ name: 'Mansee Gaur' }],
  alternates: {
    canonical: '/',
    languages: { 'en-IN': '/', 'x-default': '/' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Pragyan Academy',
    title: 'Maths Coaching for CBSE, ICSE & IGCSE | Pragyan Academy',
    description: 'Online Maths coaching for Grades 1–12 across CBSE, ICSE and IGCSE, with groups of up to 3 students per teacher and 45-minute classes.',
    images: [{ url: '/images/pragyan-academy-social.jpg', width: 1200, height: 630, alt: 'Pragyan Academy online Maths coaching for Grades 1–12' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maths Coaching for CBSE, ICSE & IGCSE | Pragyan Academy',
    description: 'Online Maths coaching for Grades 1–12 across CBSE, ICSE and IGCSE, with groups of up to 3 students per teacher and 45-minute classes.',
    images: ['/images/pragyan-academy-social.jpg'],
  },
};

export default function Home() {
  const source = readFileSync(join(process.cwd(), 'src-home.html'), 'utf8');
  const jsonLdSource = source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  const structuredData = jsonLdSource ? JSON.stringify(JSON.parse(jsonLdSource)).replace(/</g, '\\u003c') : '';
  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const content = body
    .replace(/\s*<script[^>]*>[^]*?<\/script>/gi, '')
    .replace(/\s*<script[^>]*><\/script>/gi, '')
    .replace(/<div class="badge">[\s\S]*?<\/div>/, '')
    .replace(/<section class="testimonials"[\s\S]*?<\/section>/, '<section class="testimonials" id="testimonials"><div class="container"><span class="eyebrow">A thoughtful first step</span><h2 class="h2">See if the teaching feels right for your child.</h2><p>Book a free first connect or demo and share your child’s grade, board, and learning goals in the booking notes.</p></div></section>')
    .replace('lifts school grades, builds problem-solving skills, and makes every session a class your child won\'t want to miss.', 'builds understanding and problem-solving skills through calm, concept-first lessons.')
    .replace('Five ways our classroom is different from the rest.', 'A calm, concept-first way to learn Maths.')
    .replace('Visible school results', 'Progress you can discuss')
    .replace('Small batches', 'Personal attention')
    .replace('Every doubt heard, every child seen.', 'Lessons shaped around your child’s questions.')
    .replace('Personal &amp; online sessions available', 'Online tutoring · Contact us to confirm class availability')
    .replace('Mon – Sat · 9:00 AM – 8:00 PM', 'Mon – Sat · 9:00 AM – 8:00 PM IST')
    .replace('<!-- ===== APPROACH / WHY ===== -->', '<section class="about learning-coverage" aria-labelledby="coverage-title"><div class="container"><span class="eyebrow">Learning without borders</span><h2 class="h2" id="coverage-title">Maths support for your child’s board and goals.</h2><div class="coverage-grid"><article><h3>Boards</h3><p>CBSE · ICSE · IGCSE</p></article><article><h3>Grades</h3><p>1–12</p></article><article><h3>Students in</h3><p>India · Dubai · Australia</p></article><article><h3>Small groups</h3><p>Up to 3 students per teacher</p></article><article><h3>Regular class</h3><p>45 minutes</p></article><article><h3>Olympiad preparation</h3><p>CMO · IMO · SEAMO</p></article></div></div></section>\n\n<!-- ===== APPROACH / WHY ===== -->')
    .replace('<nav class="social-links" aria-label="Follow Pragyan Academy and connect with Mansee">', '<nav class="social-links" aria-label="Follow Pragyan Academy and connect with Mansee"><a href="mailto:gaurmansee164@gmail.com">Email Pragyan Academy</a>');
  return <>
    {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />}
    <div dangerouslySetInnerHTML={{ __html: content }} />
  </>;
}
