import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const metadata = {
  title: 'Maths Coaching for CBSE, ICSE & IGCSE | Pragyan Academy',
  description: 'Online Maths learning for CBSE, ICSE and IGCSE students in India, Dubai and Australia, with CMO, IMO and SEAMO Olympiad preparation.',
  alternates: { canonical: '/' },
};

export default function Home() {
  const source = readFileSync(join(process.cwd(), 'src-home.html'), 'utf8');
  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const content = body
    .replace(/\s*<script[^>]*>[^]*?<\/script>/gi, '')
    .replace(/\s*<script[^>]*><\/script>/gi, '')
    .replace(/<div class="badge">[\s\S]*?<\/div>/, '')
    .replace(/<section class="testimonials"[\s\S]*?<\/section>/, '<section class="testimonials" id="testimonials"><div class="container"><span class="eyebrow">A thoughtful first step</span><h2 class="h2">See if the teaching feels right for your child.</h2><p>Book a 30-minute demo and share your child’s grade, board, subject and current learning goals in the booking notes so the session can be prepared.</p></div></section>')
    .replace('<strong>1:1</strong><span>Personal attention</span>', '<strong>Personal</strong><span>Attention for each learner</span>')
    .replace('lifts school grades, builds problem-solving skills, and makes every session a class your child won\'t want to miss.', 'builds understanding and problem-solving skills through calm, concept-first lessons.')
    .replace('Weekly</strong><span>Progress check-ins', 'Weekly</strong><span>Parent check-ins')
    .replace('Five ways our classroom is different from the rest.', 'A calm, concept-first way to learn Maths.')
    .replace('Visible school results', 'Progress you can discuss')
    .replace('Small batches', 'Personal attention')
    .replace('Every doubt heard, every child seen.', 'Lessons shaped around your child’s questions.')
    .replace('Personal &amp; online sessions available', 'Online tutoring · Contact us to confirm class availability')
    .replace('Mon – Sat · 9:00 AM – 8:00 PM', 'Mon – Sat · 9:00 AM – 8:00 PM IST')
    .replace('Personalized online coaching in Maths and Science that builds confidence, strengthens concepts, and helps your child enjoy learning.', 'Online Maths coaching for CBSE, ICSE and IGCSE students in India, Dubai and Australia. Build strong concepts and prepare for CMO, IMO and SEAMO Olympiads.')
    .replace('<!-- ===== APPROACH / WHY ===== -->', '<section class="about learning-coverage" aria-labelledby="coverage-title"><div class="container"><span class="eyebrow">Learning without borders</span><h2 class="h2" id="coverage-title">Support for your child’s board and goals.</h2><div class="coverage-grid"><article><h3>Boards</h3><p>CBSE · ICSE · IGCSE</p></article><article><h3>Students in</h3><p>India · Dubai · Australia</p></article><article><h3>Olympiad preparation</h3><p>CMO · IMO · SEAMO</p></article></div></div></section>\n\n<!-- ===== APPROACH / WHY ===== -->')
    .replace('<p class="footer__copy">', '<nav class="footer__policies" aria-label="Policies"><a href="/policies/">Policies</a><a href="/policies/privacy/">Privacy</a><a href="/policies/terms/">Terms</a><a href="/policies/refunds/">Refunds</a><a href="/policies/pricing/">Pricing</a><a href="/policies/contact/">Contact</a></nav><p class="footer__copy">');
  return <div dangerouslySetInnerHTML={{ __html: content }} />;
}
