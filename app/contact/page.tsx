import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import styles from '@/app/components/ContentPage.module.css';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'SEVTEX — Contact',
  description: 'Contactează echipa SEVTEX.',
};

export default function ContactPage() {
  return (
    <ContentPageShell eyebrow="Suntem aici" title={<>Contactează-<em>ne</em></>}>
      <p>
        Echipa noastră răspunde de luni până sâmbătă, 9:00–18:00. Poți să ne scrii direct la{' '}
        <span className={styles.placeholder}>[EMAIL DE CONTACT]</span> sau completează formularul de mai jos.
      </p>
      <div style={{ marginTop: 32 }}>
        <ContactForm />
      </div>
    </ContentPageShell>
  );
}
