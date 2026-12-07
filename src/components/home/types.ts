import type { CSSProperties } from 'react';

export type HomeProduct = {
  id: string;
  name: string;
  category: string;
  description?: string;
  price?: number;
  image: string;
  available?: boolean;
  customizable: boolean;
  href?: string;
};

export type HomeSettings = {
  storeName?: string;
  gold?: string;
  background?: string;
};

export type HomeProps = {
  products: HomeProduct[];
  stitchingProducts: HomeProduct[];
  settings: HomeSettings;
  style?: CSSProperties;
  catalogState: 'loading' | 'ready' | 'error';
  onRetry: () => void;
};

export const productHref = (product: HomeProduct) => {
  if (product.href) return product.href;
  if (!product.customizable) return '#collection';
  const type = product.category.toLowerCase() === 'abaya' ? '&productType=Abaya' : '';
  return '/customize?product=' + encodeURIComponent(product.id) + type;
};