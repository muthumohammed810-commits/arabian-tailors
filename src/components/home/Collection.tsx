'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import type { HomeProduct } from './types';

export default function Collection({ products, stitchingProducts, catalogState, onRetry }: {
  products: HomeProduct[];
  stitchingProducts: HomeProduct[];
  catalogState: 'loading' | 'ready' | 'error';
  onRetry: () => void;
}) {
  const categories = useMemo(() => ['All', 'Abaya', 'Kandura', 'Fabrics', 'Stitching', 'Custom Design'], []);
  const [active, setActive] = useState('All');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const available = products.filter((product) => product.available !== false);
  const visible = active === 'All' ? products
    : active === 'Custom Design' ? []
    : active === 'Fabrics' ? available.filter((product) => product.category.toLowerCase() === 'fabric')
    : active === 'Stitching' ? stitchingProducts
    : available.filter((product) => product.category.toLowerCase() === active.toLowerCase());

  useEffect(() => setExpandedCard(null), [active]);

  return (
    <section id="collection" aria-labelledby="at-collection-title">
      <span className="at-eyebrow">The atelier edit</span>
      <h2 id="at-collection-title">Made to be <i>yours.</i></h2>
      <p className="at-sub">Explore the pieces in our collection. Each begins with a conversation.</p>

      <div className="at-collection-toolbar">
        <div className="at-filters at-glass" role="group" aria-label="Filter products by category">
          {categories.map((category) => <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
        </div>
        <span className="at-piece-count" aria-live="polite">
          {catalogState === 'loading' ? 'LOADING' : catalogState === 'error' ? 'UNAVAILABLE' : String(visible.length).padStart(2, '0') + ' PIECES'}
        </span>
      </div>

      {active === 'Custom Design' ? <div className="at-custom-design at-glass">
        <div className="at-custom-design-mark" aria-hidden="true">✳</div>
        <div><span className="at-eyebrow">A garment, your way</span><h3>Begin with a blank canvas.</h3><p>Choose your silhouette, cloth, colour and fit in a guided, step-by-step experience.</p><a href="/customize">Start your design <span aria-hidden="true">↗</span></a></div>
      </div> : catalogState === 'loading' ? <p className="at-state-message" role="status">Loading the live collection…</p>
        : catalogState === 'error' ? <div className="at-state-message" role="alert"><p>The collection is temporarily unavailable.</p><button className="at-retry" type="button" onClick={onRetry}>Try again</button></div>
          : visible.length ? <div className="at-grid" data-product-count={visible.length}>
            {visible.map((product, index) => <ProductCard key={product.id} product={product} index={index} expanded={expandedCard === product.id} onToggle={() => setExpandedCard((current) => current === product.id ? null : product.id)} />)}
          </div> : <p className="at-empty">No available pieces in this collection. <a href="/customize">Create a custom design ↗</a></p>}
    </section>
  );
}