'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from '@/app/components/AuthForm.module.css';

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'A apărut o eroare. Încearcă din nou.');
        return;
      }
      // Admins always land in the admin panel, even if they arrived at /login via a link
      // that set an explicit ?redirect= toward a customer-facing page (e.g. /account/wishlist).
      const redirect = data.user.role === 'ADMIN' ? '/admin' : (searchParams.get('redirect') || '/account');
      router.push(redirect);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>Bine ai revenit</p>
        <h1 className={styles.title}>Autentificare <em>cont</em></h1>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="maria@example.ro" />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="password">Parolă</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parola ta" />
            </div>
          </div>
          <button type="submit" className={styles.submit} disabled={loading}>
            {loading ? 'Se autentifică...' : 'Autentificare'}
          </button>
        </form>

        <p className={styles.switch}>
          Nu ai cont? <Link href="/register">Creează unul</Link>
        </p>
      </div>
    </div>
  );
}
