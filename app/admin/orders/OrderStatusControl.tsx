'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../Admin.module.css';

const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;
const STATUS_LABELS: Record<string, string> = {
  PENDING: 'În așteptare', CONFIRMED: 'Confirmată', SHIPPED: 'Expediată', DELIVERED: 'Livrată', CANCELLED: 'Anulată',
};

export default function OrderStatusControl({ orderNumber, currentStatus }: { orderNumber: string; currentStatus: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(newStatus: string) {
    setError(null);
    setSaving(true);
    const prev = status;
    setStatus(newStatus);
    try {
      const res = await fetch(`/api/admin/orders/${orderNumber}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? 'Actualizarea a eșuat.');
        setStatus(prev);
        return;
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={styles.field} style={{ maxWidth: 260 }}>
      <label>Status comandă</label>
      <select value={status} disabled={saving} onChange={(e) => handleChange(e.target.value)}>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </select>
      {error && <span style={{ color: 'var(--rust)', fontSize: 12 }}>{error}</span>}
    </div>
  );
}
