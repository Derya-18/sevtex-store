'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './CookieBanner.module.css';

export const COOKIE_CONSENT_KEY = 'sevtex_cookie_consent';

export function getCookieConsent(): 'accepted' | 'rejected' | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`${COOKIE_CONSENT_KEY}=(accepted|rejected)`));
  return (match?.[1] as 'accepted' | 'rejected') ?? null;
}

export function setCookieConsent(value: 'accepted' | 'rejected') {
  document.cookie = `${COOKIE_CONSENT_KEY}=${value}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
}

export default function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookieConsent() === null);
  }, []);

  function respond(value: 'accepted' | 'rejected') {
    setCookieConsent(value);
    setVisible(false);
  }

  // The admin panel isn't customer-facing, so the consent banner doesn't apply there.
  if (pathname?.startsWith('/admin')) return null;
  if (!visible) return null;

  return (
    <div className={styles.banner}>
      <p className={styles.text}>
        Folosim cookie-uri esențiale pentru funcționarea site-ului (coș, sesiune) și, dacă accepți, cookie-uri
        pentru analiză. Detalii în <Link href="/cookie-settings">Setările de cookie-uri</Link>.
      </p>
      <div className={styles.actions}>
        <button className={styles.reject} onClick={() => respond('rejected')}>Doar esențiale</button>
        <button className={styles.accept} onClick={() => respond('accepted')}>Accept toate</button>
      </div>
    </div>
  );
}
