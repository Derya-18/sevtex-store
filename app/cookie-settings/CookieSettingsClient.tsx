'use client';

import { useEffect, useState } from 'react';
import { getCookieConsent, setCookieConsent } from '@/app/components/CookieBanner';
import authStyles from '@/app/components/AuthForm.module.css';

export default function CookieSettingsClient() {
  const [consent, setConsent] = useState<'accepted' | 'rejected' | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setConsent(getCookieConsent());
  }, []);

  function save(value: 'accepted' | 'rejected') {
    setCookieConsent(value);
    setConsent(value);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div style={{ maxWidth: 480 }}>
      <p style={{ fontSize: 13, color: 'var(--earth)', marginBottom: 24 }}>
        Preferință curentă:{' '}
        <strong>
          {consent === 'accepted' ? 'Toate cookie-urile acceptate' : consent === 'rejected' ? 'Doar cookie-uri esențiale' : 'Nesetat încă'}
        </strong>
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className={authStyles.submit} style={{ marginTop: 0 }} onClick={() => save('accepted')}>
          Acceptă toate cookie-urile
        </button>
        <button
          className={authStyles.submit}
          style={{ marginTop: 0, background: 'var(--cream)', color: 'var(--charcoal)', border: '1px solid var(--sand)' }}
          onClick={() => save('rejected')}
        >
          Doar cookie-uri esențiale
        </button>
      </div>

      {saved && <p style={{ color: 'var(--success)', fontSize: 13, marginTop: 16 }}>Preferința a fost salvată.</p>}
    </div>
  );
}
