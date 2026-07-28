'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './SiteHeader.module.css';
import SearchOverlay from './SearchOverlay';

export type NavLink = {
  label: string;
  href: string;
  active?: boolean;
};

interface SiteHeaderProps {
  /** 'hero' = transparent over a hero image, turns solid on scroll (home page only).
   *  'solid' = always-solid sticky white nav (every other page). */
  variant: 'hero' | 'solid';
  links: NavLink[];
  /** Wire the nav wishlist icon to the page's own toggleWish() (product detail page only). */
  wishlistOnClick?: boolean;
  cartCount?: number;
}

export default function SiteHeader({ variant, links, wishlistOnClick, cartCount = 2 }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (variant !== 'hero') return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  const isHero = variant === 'hero';
  const navClass = isHero ? `${styles.nav} ${styles.navHero} ${scrolled ? styles.scrolled : ''}` : `${styles.nav} ${styles.navSolid}`;
  const logoClass = isHero ? `${styles.navLogo} ${!scrolled ? styles.light : ''}` : styles.navLogo;

  return (
    <>
      <nav className={navClass}>
        <Link href="/" className={logoClass}>SEVTEX</Link>
        <ul className={styles.navLinks}>
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={link.active ? styles.active : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.navActions}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
            onClick={() => setSearchOpen(true)}
            style={{ cursor: 'pointer' }}
          >
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
          </svg>
          {wishlistOnClick ? (
            <svg
              className={styles.navIcon}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
              onClick={() => (window as unknown as { toggleWish?: () => void }).toggleWish?.()}
              style={{ cursor: 'pointer' }}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          ) : (
            <Link href="/account/wishlist" aria-label="Lista de favorite">
              <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </Link>
          )}
          <Link href="/cart" className={styles.cartWrap} aria-label="Coș">
            <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {/* id kept for the product page's legacy addToCart() script, which updates this count directly */}
            <div className={styles.cartDot} id="cartCount">{cartCount}</div>
          </Link>
          <button
            className={styles.hamburger}
            aria-label="Meniu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className={`${styles.mobileMenu} ${isHero ? styles.mobileMenuFixed : ''}`}>
          {links.map((link) => (
            <Link key={link.label} href={link.href} className={link.active ? styles.active : undefined} onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
