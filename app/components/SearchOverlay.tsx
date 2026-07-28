'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './SearchOverlay.module.css';

interface SearchResult {
  slug: string;
  name: string;
  cat: string;
  price: number;
  bg: string;
  imageUrl: string | null;
}

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const handle = setTimeout(() => {
      fetch(`/api/products?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then((data) => setResults(data.products.slice(0, 8)))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(handle);
  }, [query]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.inputRow}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            placeholder="Caută produse..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {loading && <p className={styles.status}>Se caută...</p>}
        {!loading && query.trim() && results.length === 0 && <p className={styles.status}>Niciun produs găsit.</p>}

        <div className={styles.results}>
          {results.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className={styles.resultCard} onClick={onClose}>
              {p.imageUrl ? (
                <img src={p.imageUrl} alt="" className={styles.resultImg} />
              ) : (
                <div className={`${styles.resultImg} ${styles[p.bg]}`} />
              )}
              <div>
                <p className={styles.resultCat}>{p.cat}</p>
                <h3 className={styles.resultName}>{p.name}</h3>
                <p className={styles.resultPrice}>{p.price} lei</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
