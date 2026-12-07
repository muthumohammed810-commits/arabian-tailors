import type { HomeProps } from './types';
import Nav from './Nav';
import Hero from './Hero';
import Collection from './Collection';
import HowItWorks from './HowItWorks';
import Footer from './Footer';
import MobileDock from './MobileDock';
import './home.css';

export type { HomeProduct, HomeSettings } from './types';

export default function HomePage({ products, stitchingProducts, settings, style, catalogState, onRetry }: HomeProps) {
  const availableProducts = products.filter((product) => product.available !== false);
  const featured = availableProducts.find((product) => product.category.toLowerCase() === 'kandura')
    || availableProducts.find((product) => product.category.toLowerCase() === 'abaya')
    || availableProducts[0];
  const abaya = availableProducts.find((product) => product.category.toLowerCase() === 'abaya');
  const brand = settings.storeName?.trim() || 'Arabian Tailors';

  return (
    <div className="at-home" style={style}>
      <div className="at-glow" aria-hidden="true" />
      <Nav brand={brand} />
      <main className="at-wrap" id="top">
        <Hero featured={featured} abaya={abaya} />
        <Collection products={products} stitchingProducts={stitchingProducts} catalogState={catalogState} onRetry={onRetry} />
        <HowItWorks />
      </main>
      <Footer brand={brand} />
      <MobileDock />
    </div>
  );
}
