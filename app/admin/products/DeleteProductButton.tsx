'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../Admin.module.css';

export default function DeleteProductButton({ productId, productName }: { productId: string; productName: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(`Ștergi produsul "${productName}"? Această acțiune nu poate fi anulată.`)) return;
    setDeleting(true);
    const res = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error ?? 'Ștergerea a eșuat.');
      setDeleting(false);
    }
  }

  return (
    <button onClick={handleDelete} disabled={deleting} className={styles.btnOutline} style={{ color: 'var(--rust)' }}>
      {deleting ? '...' : 'Șterge'}
    </button>
  );
}
