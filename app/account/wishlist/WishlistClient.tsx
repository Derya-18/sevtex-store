'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../Account.module.css';
import cartStyles from '@/app/cart/CartClient.module.css';

interface WishlistItem {
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  bg: string;
  imageUrl: string | null;
}

export default function WishlistClient({ initialItems }: { initialItems: WishlistItem[] }) {
  const [items, setItems] = useState(initialItems);

  async function remove(slug: string) {
    await fetch(`/api/wishlist/${slug}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }

  return (
    <div>
      <h1 className={styles.title}>Lista de <em>favorite</em></h1>

      {items.length === 0 && <p className={styles.empty}>Nu ai adăugat încă produse la favorite.</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 24 }}>
        {items.map((item) => (
          <div key={item.slug}>
            <Link href={`/products/${item.slug}`}>
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt=""
                  style={{ aspectRatio: '3/4', marginBottom: 10, width: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <div
                  className={cartStyles[item.bg]}
                  style={{ aspectRatio: '3/4', marginBottom: 10 }}
                />
              )}
            </Link>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Link href={`/products/${item.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--charcoal)', textDecoration: 'none' }}>
                  {item.name}
                </Link>
                <div style={{ fontSize: 13, color: 'var(--charcoal)', marginTop: 4 }}>{item.price} lei</div>
              </div>
              <button
                onClick={() => remove(item.slug)}
                style={{ background: 'none', border: 'none', color: 'var(--tan)', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}
                title="Elimină din favorite"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
