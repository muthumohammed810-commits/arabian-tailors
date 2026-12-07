import Link from 'next/link';

export default function Nav({ brand }: { brand: string }) {
  return (
    <header className="at-nav at-glass">
      <Link className="at-brand" href="/" aria-label={`${brand} home`}>{brand}</Link>
      <nav className="at-links" aria-label="Main navigation">
        <a href="#collection">Collection</a>
        <Link href="/customize">Custom Kandura</Link>
        <a href="#craft">Our craft</a>
      </nav>
      <Link className="at-btn at-gold" href="/customize">Customize</Link>
    </header>
  );
}
