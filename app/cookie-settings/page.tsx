import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import CookieSettingsClient from './CookieSettingsClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Setări cookie-uri',
  description: 'Gestionează preferințele tale de cookie-uri.',
};

export default function CookieSettingsPage() {
  return (
    <ContentPageShell eyebrow="Confidențialitate" title={<>Setări <em>cookie-uri</em></>}>
      <h2>Cookie-uri esențiale</h2>
      <p>
        Sunt necesare pentru funcționarea de bază a site-ului: menținerea sesiunii, a coșului de cumpărături și a
        preferinței tale de consimțământ. Nu pot fi dezactivate.
      </p>
      <h2>Cookie-uri de analiză</h2>
      <p>
        Ne ajută să înțelegem cum este folosit site-ul, pentru a-l îmbunătăți. Sunt folosite doar dacă alegi
        &quot;Acceptă toate&quot; mai jos.
      </p>
      <div style={{ marginTop: 32 }}>
        <CookieSettingsClient />
      </div>
    </ContentPageShell>
  );
}
