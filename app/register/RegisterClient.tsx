'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from '@/app/components/AuthForm.module.css';

export default function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'A apărut o eroare. Încearcă din nou.');
        return;
      }
      const redirect = searchParams.get('redirect') || '/account';
      router.push(redirect);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>Cont nou</p>
        <h1 className={styles.title}>Creează-ți <em>contul</em></h1>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className={`${styles.row} ${styles.cols2}`}>
            <div className={styles.field}>
              <label htmlFor="firstName">Prenume</label>
              <input id="firstName" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Maria" />
            </div>
            <div className={styles.field}>
              <label htmlFor="lastName">Nume</label>
              <input id="lastName" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Popescu" />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="maria@example.ro" />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="password">Parolă</label>
              <input id="password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minim 8 caractere" />
            </div>
          </div>
          <button type="submit" className={styles.submit} disabled={loading}>
            {loading ? 'Se creează contul...' : 'Creează cont'}
          </button>
        </form>

        <p className={styles.switch}>
          Ai deja cont? <Link href="/login">Autentifică-te</Link>
        </p>
      </div>
    </div>
  );
}
