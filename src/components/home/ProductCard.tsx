'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { HomeProduct } from './types';
import { productHref } from './types';

export default function ProductCard({ product, index, expanded, onToggle }: { product: HomeProduct; index: number; expanded: boolean; onToggle: () => void }) {
  const price = typeof product.price === 'number' && Number.isFinite(product.price)
    ? '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(product.price)
    : null;
  return (
    <article className="at-card">
      <Link className="at-art" href={productHref(product)} aria-label={(product.customizable ? 'Customize ' : 'Explore ') + product.name}>
        {product.image ? <span className="at-real-photo" role="img" aria-label={product.name + ' product image'} style={{ backgroundImage: 'url("' + product.image + '")' }} /> : <span className="at-art-empty" aria-hidden="true" />}
        <span className="at-art-index">{String(index + 1).padStart(2, '0')} <i>—</i> {product.category}</span>
        {product.available === false && <span className="at-unavailable">Currently unavailable</span>}
        <span className="at-go" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </Link>
      <div className="at-info at-glass">
        <div className="at-product-copy">
          <small>{product.category}</small>
          <h3>{product.name}</h3>
          {price && <p className="at-price">{price}</p>}
          {product.description && <p className="at-description" id={'at-details-' + product.id} hidden={!expanded}>{product.description}</p>}
        </div>
        <div className="at-card-actions">
          {product.description && <button className="at-card-details" type="button" aria-expanded={expanded} aria-controls={'at-details-' + product.id} onClick={onToggle}>{expanded ? 'Less detail' : 'Discover details'}</button>}
          <Link className="at-card-action" href={productHref(product)} aria-label={(product.customizable ? 'Design ' : 'Explore ') + product.name}>
            {product.customizable ? 'Discover' : 'Explore'} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}