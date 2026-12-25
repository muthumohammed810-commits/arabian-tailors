import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const STEPS = [
  { n: '01', title: 'Choose a silhouette', text: 'Explore tailoring traditions with a modern point of view.' },
  { n: '02', title: 'Make it yours', text: 'Select the details and fit that feel right to you.' },
  { n: '03', title: 'Made with care', text: 'Your design is reviewed by our tailoring team before work begins.' },
];

export default function HowItWorks() {
  return (
    <section id="craft" aria-labelledby="at-how-title">
      <span className="at-eyebrow">From selection to stitch</span>
      <h2 id="at-how-title">Crafted around your <i>style.</i></h2>
      <p className="at-sub">A thoughtful process, with care at every step.</p>
      <div className="at-steps">
        {STEPS.map((step) => <article className="at-step at-glass" key={step.n}>
          <i>{step.n}</i><h3>{step.title}</h3><p>{step.text}</p>
        </article>)}
      </div>
      <div className="at-finale at-glass">
        <h2>Quiet confidence, cut to your measure.</h2>
        <Link className="at-btn at-gold" href="/customize">Start customizing <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
