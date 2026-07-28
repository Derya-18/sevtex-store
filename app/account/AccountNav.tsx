'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Account.module.css';

const LINKS = [
  { href: '/account', label: 'Dashboard' },
  { href: '/account/orders', label: 'Comenzile mele' },
  { href: '/account/addresses', label: 'Adrese salvate' },
  { href: '/account/wishlist', label: 'Lista de favorite' },
];

export default function AccountNav({ firstName }: { firstName: string | null }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  return (
    <div className={styles.sidebar}>
      <div className={styles.greeting}>Bună, <em>{firstName || 'ție'}</em></div>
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
        <button onClick={logout}>Deconectare</button>
      </nav>
    </div>
  );
}
