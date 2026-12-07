import Link from 'next/link';

export default function MobileDock() {
  return (
    <nav className="at-dock at-glass" aria-label="Quick navigation">
      <a className="at-on" href="#top">Home</a>
      <a href="#collection">Collection</a>
      <Link href="/customize">Customize</Link>
      <a href="#craft">Our craft</a>
    </nav>
  );
}
