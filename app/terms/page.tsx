import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import styles from '@/app/components/ContentPage.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Termeni și condiții',
  description: 'Termenii și condițiile de utilizare a magazinului online SEVTEX.',
};

export default function TermsPage() {
  return (
    <ContentPageShell eyebrow="Legal" title={<>Termeni &amp; <em>condiții</em></>}>
      <p>
        Acești termeni guvernează utilizarea site-ului și plasarea comenzilor la{' '}
        <span className={styles.placeholder}>[DENUMIRE FIRMĂ]</span>, CUI <span className={styles.placeholder}>[CUI]</span>,
        nr. Reg. Com. <span className={styles.placeholder}>[NR. REG. COM.]</span>, cu sediul în{' '}
        <span className={styles.placeholder}>[SEDIU]</span> (&quot;SEVTEX&quot;).
      </p>

      <h2>Comenzi și prețuri</h2>
      <p>
        Toate prețurile afișate sunt în lei (RON) și includ TVA. Confirmarea comenzii se face prin email după
        plasare. Ne rezervăm dreptul de a anula o comandă în cazul unei erori evidente de preț sau stoc.
      </p>

      <h2>Drept de retragere</h2>
      <p>
        Ai dreptul de a te retrage din contract în termen de 14 zile calendaristice de la primirea produselor, fără
        a fi nevoit să specifici un motiv, conform OUG 34/2014. Detalii complete în pagina{' '}
        <a href="/shipping-returns">Livrare &amp; Retururi</a>.
      </p>

      <h2>Soluționarea litigiilor</h2>
      <p>
        În cazul unui litigiu care nu poate fi soluționat direct cu noi, poți apela la platforma europeană de
        Soluționare Online a Litigiilor (SOL):{' '}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
          ec.europa.eu/consumers/odr
        </a>.
      </p>

      <h2>Proprietate intelectuală</h2>
      <p>
        Conținutul acestui site (text, imagini, logo) este proprietatea SEVTEX și nu poate fi reprodus fără acord
        scris prealabil.
      </p>

      <h2>Contact</h2>
      <p>
        Pentru întrebări legate de acești termeni: <span className={styles.placeholder}>[EMAIL DE CONTACT]</span>.
      </p>
    </ContentPageShell>
  );
}
