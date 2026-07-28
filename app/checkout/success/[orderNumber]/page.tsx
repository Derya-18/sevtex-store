import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import styles from '@/app/cart/CartClient.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Comandă confirmată',
  description: 'Comanda ta SEVTEX a fost confirmată.',
};

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({ where: { orderNumber } });
  if (!order) notFound();

  const session = await getSession();

  return (
    <>
      <nav className={styles.navBar}>
        <Link href="/" className={styles['nav-logo']} style={{ margin: '0 auto' }}>SEVTEX</Link>
      </nav>

      <div style={{ background: 'var(--cream)', minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center' }}>
        <div className={`${styles['success-screen']} ${styles.visible}`}>
          <div className={styles['success-icon']}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
          </div>
          <p className={styles['success-order']}>Order #{order.orderNumber}</p>
          <h2 className={styles['success-title']}>Thank you for<br />your <em>order</em></h2>
          <p className={styles['success-body']}>
            Your order has been confirmed and is being prepared. You&apos;ll receive a confirmation email shortly with your tracking details.
          </p>
          <div className={styles['success-actions']}>
            <Link href="/" className={styles['btn-checkout']} style={{ marginTop: 0, textDecoration: 'none', display: 'inline-flex', width: 'auto' }}>
              Continue Shopping
            </Link>
            {session && (
              <Link
                href={`/account/orders/${order.orderNumber}`}
                className={styles['btn-checkout']}
                style={{ marginTop: 0, background: 'var(--cream)', color: 'var(--charcoal)', border: '1px solid var(--sand)' }}
              >
                Track Order
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
