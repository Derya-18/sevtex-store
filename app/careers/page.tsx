import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import styles from '@/app/components/ContentPage.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Cariere',
  description: 'Alătură-te echipei SEVTEX.',
};

export default function CareersPage() {
  return (
    <ContentPageShell eyebrow="Alătură-te echipei" title={<>Cariere la <em>SEVTEX</em></>}>
      <p>
        Suntem o echipă mică, dedicată clothing-ului de zi cu zi făcut cu grijă. Nu avem momentan poziții deschise
        listate, dar suntem mereu curioși să cunoaștem oameni pasionați de modă, retail sau producție.
      </p>
      <p>
        Dacă vrei să ni te alături, scrie-ne la{' '}
        <span className={styles.placeholder}>[EMAIL CARIERE]</span> cu o scurtă prezentare și ce te-ar interesa să
        faci alături de noi.
      </p>
    </ContentPageShell>
  );
}
