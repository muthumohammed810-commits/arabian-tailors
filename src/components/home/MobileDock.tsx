import Link from 'next/link';

export default function MobileDock() {
  return (
    <nav className="at-dock at-glass" aria-label="Quick navigation">
      <a href="#collection">Discover</a>
      <Link href="/customize">Custom</Link>
      <a href="#craft">Our craft</a>
    </nav>
  );
}
