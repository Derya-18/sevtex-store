import type { Metadata } from 'next';
import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import styles from '../Account.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Comenzile mele',
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'În așteptare',
  CONFIRMED: 'Confirmată',
  SHIPPED: 'Expediată',
  DELIVERED: 'Livrată',
  CANCELLED: 'Anulată',
};

export default async function OrdersPage() {
  const user = await requireUser('/account/orders');
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    include: { items: true },
  });

  return (
    <div>
      <h1 className={styles.title}>Comenzile <em>mele</em></h1>

      {orders.length === 0 && <p className={styles.empty}>Nu ai plasat încă nicio comandă.</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/account/orders/${order.orderNumber}`}
            style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '18px 20px', border: '1px solid var(--sand)', textDecoration: 'none', color: 'inherit',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--charcoal)' }}>#{order.orderNumber}</div>
              <div style={{ fontSize: 12, color: 'var(--tan)', marginTop: 4 }}>
                {order.items.length} produse · {new Date(order.createdAt).toLocaleDateString('ro-RO')}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, color: 'var(--bark)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {STATUS_LABELS[order.status] ?? order.status}
              </div>
              <div style={{ fontSize: 16, color: 'var(--charcoal)', marginTop: 4 }}>{order.total} lei</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
