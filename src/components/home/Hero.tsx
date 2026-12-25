import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { HomeProduct } from './types';
import { productHref } from './types';

export default function Hero({ featured, abaya }: { featured?: HomeProduct; abaya?: HomeProduct }) {
  return (
    <section className="at-hero" aria-labelledby="at-hero-title">
      <div className="at-hero-copy">
        <span className="at-kicker">ARABIAN TAILORS · INDIA</span>
        <h1 id="at-hero-title">Tailoring,<br /><i>refined.</i></h1>
        <p className="at-lede">Precision-crafted kanduras and traditional garments, tailored to your measurements and your style.</p>
        <div className="at-cta">
          <a className="at-btn at-glass at-clear" href="#collection">Explore collection <ArrowRight size={15} aria-hidden="true" /></a>
          <Link className="at-btn at-gold" href="/customize">Design your Kandura <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="at-hero-abaya" href={abaya ? productHref(abaya) : '/customize?productType=Abaya'}>Explore the Abaya <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>

      <div className="at-stage" aria-label={featured ? `Featured ${featured.name}` : 'Arabian Tailors collection'}>
        {featured?.image && <span className="at-real-photo" role="img" aria-label={`${featured.name} product image`} style={{ backgroundImage: `url("${featured.image}")` }} />}
        <span className="at-chip at-glass at-c1">Made to measure</span>
        {featured && <div className="at-bar at-glass">
          <div><small>Featured piece</small><b>{featured.name}</b></div>
          <Link href={productHref(featured)}>{featured.customizable ? 'Customize' : 'Explore'}</Link>
        </div>}
        {!featured && <div className="at-stage-empty"><span>ARABIAN TAILORS</span></div>}
      </div>
    </section>
  );
}
