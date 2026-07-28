import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import styles from './Admin.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX Admin — Dashboard',
};

export default async function AdminDashboard() {
  const [productCount, orderCount, revenueAgg, allInventory, recentOrders] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.inventory.findMany(),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  // Prisma can't compare two columns of the same row in a `where` filter directly,
  // so the low-stock count is computed here instead of via a DB-side query.
  const lowStock = allInventory.filter((i) => i.quantityOnHand <= i.lowStockThreshold).length;

  return (
    <div>
      <h1 className={styles.title}>Bine ai <em>venit</em></h1>
      <p className={styles.subtitle}>Panou de administrare SEVTEX</p>

      <div className={styles.statGrid}>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{productCount}</div>
          <div className={styles.statLabel}>Produse</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{orderCount}</div>
          <div className={styles.statLabel}>Comenzi</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{revenueAgg._sum.total ?? 0} lei</div>
          <div className={styles.statLabel}>Venit total</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNum} style={{ color: lowStock > 0 ? 'var(--rust)' : undefined }}>{lowStock}</div>
          <div className={styles.statLabel}>Stoc redus</div>
        </div>
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 16, color: 'var(--charcoal)' }}>Comenzi recente</h2>
      <table className={styles.table}>
        <thead>
          <tr><th>Comandă</th><th>Data</th><th>Status</th><th>Total</th></tr>
        </thead>
        <tbody>
          {recentOrders.map((o) => (
            <tr key={o.id}>
              <td><Link href={`/admin/orders/${o.orderNumber}`}>#{o.orderNumber}</Link></td>
              <td>{new Date(o.createdAt).toLocaleDateString('ro-RO')}</td>
              <td>{o.status}</td>
              <td>{o.total} lei</td>
            </tr>
          ))}
          {recentOrders.length === 0 && (
            <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--tan)' }}>Nicio comandă încă.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
