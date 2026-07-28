'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Admin.module.css';

const LINKS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/products', label: 'Produse' },
  { href: '/admin/orders', label: 'Comenzi' },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  return (
    <div className={styles.sidebar}>
      <Link href="/admin" className={styles.logo}>SEVTEX</Link>
      <span className={styles.badge}>Admin</span>
      <nav className={styles.nav}>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? styles.active : undefined}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/">Vezi site-ul</Link>
        <button onClick={logout}>Deconectare</button>
      </nav>
    </div>
  );
}
