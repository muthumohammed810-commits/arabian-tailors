'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Nav({ brand }: { brand: string }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <header className="at-nav at-glass">
      <Link className="at-brand" href="/" aria-label={`${brand} home`}>{brand}</Link>
      <nav className={`at-links ${mobileMenu ? 'at-links-open' : ''}`} aria-label="Main navigation">
        <a href="#collection" onClick={() => setMobileMenu(false)}>Collection</a>
        <Link href="/customize" onClick={() => setMobileMenu(false)}>Custom Kandura</Link>
        <a href="#craft" onClick={() => setMobileMenu(false)}>Our craft</a>
      </nav>
      <div className="at-nav-actions">
        <Link className="at-btn at-gold at-nav-appointment" href="/customize">Book a fitting</Link>
        <button className="at-mobile-menu-toggle" type="button" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileMenu}>
          {mobileMenu ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
