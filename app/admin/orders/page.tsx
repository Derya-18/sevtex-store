import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import styles from '../Admin.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX Admin — Comenzi',
};

const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;
const STATUS_LABELS: Record<string, string> = {
  PENDING: 'În așteptare', CONFIRMED: 'Confirmată', SHIPPED: 'Expediată', DELIVERED: 'Livrată', CANCELLED: 'Anulată',
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const filter = status && STATUSES.includes(status as (typeof STATUSES)[number]) ? status : undefined;

  const orders = await prisma.order.findMany({
    where: filter ? { status: filter as (typeof STATUSES)[number] } : undefined,
    include: { user: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <h1 className={styles.title}>Comenzi</h1>
      <p className={styles.subtitle}>{orders.length} comenzi{filter ? ` · ${STATUS_LABELS[filter]}` : ''}</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        <Link href="/admin/orders" className={!filter ? styles.btn : styles.btnOutline}>Toate</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin/orders?status=${s}`} className={filter === s ? styles.btn : styles.btnOutline}>
            {STATUS_LABELS[s]}
          </Link>
        ))}
      </div>

      <table className={styles.table}>
        <thead>
          <tr><th>Comandă</th><th>Client</th><th>Data</th><th>Status</th><th>Total</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td><Link href={`/admin/orders/${o.orderNumber}`}>#{o.orderNumber}</Link></td>
              <td>{o.user ? `${o.user.firstName ?? ''} ${o.user.lastName ?? ''}`.trim() || o.user.email : `${o.guestEmail} (guest)`}</td>
              <td>{new Date(o.createdAt).toLocaleDateString('ro-RO')}</td>
              <td>{STATUS_LABELS[o.status]}</td>
              <td>{o.total} lei</td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--tan)' }}>Nicio comandă.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
