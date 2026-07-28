import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';
import styles from '@/app/components/ContentPage.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Politica de confidențialitate',
  description: 'Cum colectăm, folosim și protejăm datele tale personale.',
};

export default function PrivacyPolicyPage() {
  return (
    <ContentPageShell eyebrow="Legal" title={<>Politica de <em>confidențialitate</em></>}>
      <p>
        Operator de date: <span className={styles.placeholder}>[DENUMIRE FIRMĂ]</span>, CUI{' '}
        <span className={styles.placeholder}>[CUI]</span>, nr. Reg. Com.{' '}
        <span className={styles.placeholder}>[NR. REG. COM.]</span>, cu sediul în{' '}
        <span className={styles.placeholder}>[SEDIU]</span> (&quot;SEVTEX&quot;, &quot;noi&quot;).
      </p>

      <h2>Ce date colectăm</h2>
      <ul>
        <li>Date de identificare și contact (nume, email, telefon) la crearea unui cont sau plasarea unei comenzi.</li>
        <li>Adrese de livrare/facturare.</li>
        <li>Istoricul comenzilor și preferințele de produse (ex. lista de favorite).</li>
        <li>Date tehnice (cookie-uri, adresă IP) — vezi <a href="/cookie-settings">Politica de cookie-uri</a>.</li>
      </ul>

      <h2>Cum folosim datele</h2>
      <p>
        Datele sunt folosite pentru procesarea comenzilor, comunicarea legată de comandă, administrarea contului
        tău și, dacă ai consimțit, pentru comunicări de marketing (newsletter).
      </p>

      <h2>Drepturile tale (GDPR)</h2>
      <p>
        Ai dreptul de acces, rectificare, ștergere, restricționare a prelucrării, portabilitate a datelor și
        opoziție, conform Regulamentului (UE) 2016/679 (GDPR). Pentru a-ți exercita oricare dintre aceste drepturi,
        contactează-ne prin pagina de <a href="/contact">Contact</a>.
      </p>

      <h2>Păstrarea datelor</h2>
      <p>
        Păstrăm datele contului atât timp cât acesta este activ, iar datele legate de comenzi conform obligațiilor
        legale de arhivare fiscală și contabilă.
      </p>

      <h2>Contact</h2>
      <p>
        Pentru orice întrebare legată de confidențialitatea datelor: <span className={styles.placeholder}>[EMAIL DE CONTACT]</span>.
      </p>
    </ContentPageShell>
  );
}
