import type { Metadata } from 'next';
import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import styles from './Account.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Contul meu',
};

export default async function AccountDashboard() {
  const user = await requireUser('/account');
  const [orderCount, addressCount, wishlistCount] = await Promise.all([
    prisma.order.count({ where: { userId: user.id } }),
    prisma.address.count({ where: { userId: user.id } }),
    prisma.wishlistItem.count({ where: { userId: user.id } }),
  ]);

  return (
    <div>
      <h1 className={styles.title}>Contul <em>meu</em></h1>
      <p className={styles.subtitle}>{user.email}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, maxWidth: 640 }}>
        <Link href="/account/orders" style={{ textDecoration: 'none', border: '1px solid var(--sand)', padding: '24px 20px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--charcoal)' }}>{orderCount}</div>
          <div style={{ fontSize: 12, color: 'var(--bark)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>Comenzi</div>
        </Link>
        <Link href="/account/addresses" style={{ textDecoration: 'none', border: '1px solid var(--sand)', padding: '24px 20px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--charcoal)' }}>{addressCount}</div>
          <div style={{ fontSize: 12, color: 'var(--bark)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>Adrese</div>
        </Link>
        <Link href="/account/wishlist" style={{ textDecoration: 'none', border: '1px solid var(--sand)', padding: '24px 20px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--charcoal)' }}>{wishlistCount}</div>
          <div style={{ fontSize: 12, color: 'var(--bark)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>Favorite</div>
        </Link>
      </div>
    </div>
  );
}
