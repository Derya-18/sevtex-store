'use client';

import { useState } from 'react';
import authStyles from '@/app/components/AuthForm.module.css';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) {
        setStatus('error');
        return;
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return <p style={{ color: 'var(--success)', fontSize: 14 }}>Mulțumim! Mesajul tău a fost trimis — îți vom răspunde cât mai curând.</p>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
      {status === 'error' && <div className={authStyles.error}>A apărut o eroare. Încearcă din nou.</div>}
      <div className={authStyles.row}>
        <div className={authStyles.field}>
          <label>Nume</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Numele tău" />
        </div>
      </div>
      <div className={authStyles.row}>
        <div className={authStyles.field}>
          <label>Email</label>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.ro" />
        </div>
      </div>
      <div className={authStyles.row}>
        <div className={authStyles.field}>
          <label>Mesaj</label>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Cu ce te putem ajuta?"
            style={{
              padding: '12px 14px', background: 'var(--cream)', border: '1px solid var(--sand)',
              fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--charcoal)', outline: 'none', resize: 'vertical',
            }}
          />
        </div>
      </div>
      <button type="submit" className={authStyles.submit} disabled={status === 'sending'} style={{ width: 'auto', padding: '14px 32px' }}>
        {status === 'sending' ? 'Se trimite...' : 'Trimite mesajul'}
      </button>
    </form>
  );
}
