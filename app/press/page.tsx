import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import styles from '@/app/components/ContentPage.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Presă',
  description: 'Materiale de presă și contact media SEVTEX.',
};

export default function PressPage() {
  return (
    <ContentPageShell eyebrow="Media" title={<>Presă &amp; <em>media</em></>}>
      <p>
        Pentru solicitări de presă, materiale foto sau interviuri, ne poți contacta la{' '}
        <span className={styles.placeholder}>[EMAIL PRESĂ]</span>.
      </p>
      <h2>Despre SEVTEX</h2>
      <p>
        SEVTEX este un brand românesc de îmbrăcăminte de zi cu zi, fondat pe ideea că hainele purtate constant
        merită aceeași grijă ca piesele de ocazie. Citește mai multe pe pagina <a href="/about">Povestea noastră</a>.
      </p>
    </ContentPageShell>
  );
}
