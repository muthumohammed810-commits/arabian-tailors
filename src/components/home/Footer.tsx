import Link from 'next/link';

export default function Footer({ brand }: { brand: string }) {
  return (
    <footer className="at-footer">
      <div className="at-wrap at-footer-inner">
        <Link className="at-brand" href="/" aria-label={brand + ' home'}>{brand}</Link>
        <span>Considered craftsmanship. A personal fit.</span>
        <div className="at-footer-actions">
          <Link href="/customize">Start an order</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}