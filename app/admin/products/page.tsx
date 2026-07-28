import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import styles from '../Admin.module.css';
import DeleteProductButton from './DeleteProductButton';

export const metadata: Metadata = {
  title: 'SEVTEX Admin — Produse',
};

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true, variants: { include: { inventory: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 className={styles.title}>Produse</h1>
          <p className={styles.subtitle}>{products.length} produse în catalog</p>
        </div>
        <Link href="/admin/products/new" className={styles.btn}>+ Adaugă produs</Link>
      </div>

      <table className={styles.table}>
        <thead>
          <tr><th>Produs</th><th>Categorie</th><th>Preț</th><th>Stoc total</th><th>Variante</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const totalStock = p.variants.reduce((sum, v) => sum + (v.inventory?.quantityOnHand ?? 0), 0);
            return (
              <tr key={p.id}>
                <td><Link href={`/admin/products/${p.id}/edit`}>{p.name}</Link></td>
                <td>{p.category.name}</td>
                <td>{p.basePrice} lei{p.compareAtPrice ? ` (redus de la ${p.compareAtPrice})` : ''}</td>
                <td style={{ color: totalStock === 0 ? 'var(--rust)' : undefined }}>{totalStock}</td>
                <td>{p.variants.length}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  <Link href={`/admin/products/${p.id}/edit`} className={styles.btnOutline}>Editează</Link>
                  <DeleteProductButton productId={p.id} productName={p.name} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
