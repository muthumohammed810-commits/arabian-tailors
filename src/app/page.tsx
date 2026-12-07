'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { products as catalogProducts, styles as tailoringStyles, type Product } from '@/lib/catalog';
import { productImageSource } from '@/lib/product-image-url';
import HomePage, { type HomeProduct, type HomeSettings } from '@/components/home/HomePage';

type StoreProduct = Product & {
  images?: string[];
  available?: boolean;
  stitchingType?: string;
  customizationSteps?: { id: string; title: string; options: { id: string; name: string }[] }[];
};

type StoreSettings = HomeSettings & { background?: string };
const safeColor = (value: string | undefined, fallback: string) => value && /^#[\da-f]{6}$/i.test(value) ? value : fallback;

export default function Home() {
  const [products, setProducts] = useState<StoreProduct[]>(catalogProducts);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>({});

  useEffect(() => {
    let cancelled = false;
    fetch('/api/store-data', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.products)) setProducts(data.products as StoreProduct[]);
        if (data.settings && typeof data.settings === 'object' && !Array.isArray(data.settings)) {
          setStoreSettings(data.settings as StoreSettings);
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const liveProducts: HomeProduct[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    description: product.description,
    price: typeof product.price === 'number' && Number.isFinite(product.price) ? product.price : undefined,
    image: productImageSource(product.images?.find(Boolean) || product.image || ''),
    available: product.available,
    customizable: product.category.toLowerCase() === 'kandura' || product.category.toLowerCase() === 'abaya' || Boolean(product.customizationSteps?.length),
  }));
  const availableProducts = liveProducts.filter((product) => product.available !== false);
  const kanduraProducts = availableProducts.filter((product) => product.category.toLowerCase() === 'kandura');
  const stitchingProducts: HomeProduct[] = kanduraProducts.length
    ? kanduraProducts.map((product) => {
      const source = products.find((item) => item.id === product.id);
      return { ...product, category: 'Stitching', name: source?.stitchingType ? source.stitchingType + ' tailoring' : product.name };
    })
    : tailoringStyles.map((option) => ({
      id: 'stitching-' + option.id,
      name: option.name + ' tailoring',
      category: 'Stitching',
      description: option.desc,
      price: option.price,
      image: productImageSource(option.image),
      customizable: true,
      href: '/customize',
    }));

  const homeStyle = {
    '--lh-gold': safeColor(storeSettings.gold, '#C9A96E'),
    '--lh-ink': safeColor(storeSettings.background, '#0B0B0D'),
  } as CSSProperties;

  return <HomePage
    products={liveProducts}
    stitchingProducts={stitchingProducts}
    settings={storeSettings}
    style={homeStyle}
    catalogState="ready"
    onRetry={() => {}}
  />;
}
