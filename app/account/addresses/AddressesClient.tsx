'use client';

import { useState } from 'react';
import styles from '../Account.module.css';

interface Address {
  id: string;
  label: string | null;
  firstName: string;
  lastName: string;
  phone: string;
  street: string;
  aptBlock: string | null;
  city: string;
  county: string;
  postalCode: string;
  isDefault: boolean;
}

export default function AddressesClient({ initialAddresses }: { initialAddresses: Address[] }) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    label: '', firstName: '', lastName: '', phone: '',
    street: '', aptBlock: '', city: '', county: '', postalCode: '', isDefault: false,
  });

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/account/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setAddresses((prev) => [...prev.map((a) => (form.isDefault ? { ...a, isDefault: false } : a)), data]);
        setForm({ label: '', firstName: '', lastName: '', phone: '', street: '', aptBlock: '', city: '', county: '', postalCode: '', isDefault: false });
        setShowForm(false);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/account/addresses/${id}`, { method: 'DELETE' });
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div>
      <h1 className={styles.title}>Adrese <em>salvate</em></h1>

      {addresses.length === 0 && !showForm && <p className={styles.empty}>Nu ai nicio adresă salvată.</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {addresses.map((addr) => (
          <div key={addr.id} style={{ border: '1px solid var(--sand)', padding: '16px 20px', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 13, color: 'var(--earth)', lineHeight: 1.7 }}>
              {addr.label && <strong style={{ color: 'var(--charcoal)' }}>{addr.label}{addr.isDefault ? ' · Implicită' : ''}<br /></strong>}
              {addr.firstName} {addr.lastName}<br />
              {addr.street}{addr.aptBlock ? `, ${addr.aptBlock}` : ''}<br />
              {addr.city}, {addr.county}, {addr.postalCode}<br />
              {addr.phone}
            </div>
            <button
              onClick={() => handleDelete(addr.id)}
              style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--tan)', cursor: 'pointer', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em' }}
            >
              Șterge
            </button>
          </div>
        ))}
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          style={{ padding: '12px 24px', background: 'var(--charcoal)', color: 'var(--warm-white)', border: 'none', cursor: 'pointer', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}
        >
          + Adaugă adresă
        </button>
      )}

      {showForm && (
        <form onSubmit={handleAdd} style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input placeholder="Etichetă (ex: Acasă)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} style={inputStyle} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input required placeholder="Prenume" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} style={inputStyle} />
            <input required placeholder="Nume" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} style={inputStyle} />
          </div>
          <input required placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
          <input required placeholder="Stradă" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} style={inputStyle} />
          <input placeholder="Bloc / Apartament" value={form.aptBlock} onChange={(e) => setForm({ ...form, aptBlock: e.target.value })} style={inputStyle} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input required placeholder="Oraș" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} style={inputStyle} />
            <input required placeholder="Județ" value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })} style={inputStyle} />
          </div>
          <input required placeholder="Cod poștal" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} style={inputStyle} />
          <label style={{ fontSize: 12, color: 'var(--earth)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
            Setează ca adresă implicită
          </label>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" disabled={saving} style={{ padding: '12px 24px', background: 'var(--charcoal)', color: 'var(--warm-white)', border: 'none', cursor: 'pointer', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {saving ? 'Se salvează...' : 'Salvează'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} style={{ padding: '12px 24px', background: 'none', border: '1px solid var(--sand)', cursor: 'pointer', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Anulează
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '12px 14px',
  background: 'var(--cream)',
  border: '1px solid var(--sand)',
  fontFamily: 'var(--font-body)',
  fontSize: 13,
  color: 'var(--charcoal)',
  outline: 'none',
};
