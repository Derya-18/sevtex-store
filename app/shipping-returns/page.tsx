import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';

export const metadata: Metadata = {
  title: 'SEVTEX — Livrare & Retururi',
  description: 'Politica de livrare și retur SEVTEX pentru comenzi în România.',
};

export default function ShippingReturnsPage() {
  return (
    <ContentPageShell eyebrow="Politici" title={<>Livrare &amp; <em>retururi</em></>}>
      <h2>Livrare</h2>
      <p>Livrăm în toată România prin Fan Courier (standard) și Sameday (express).</p>
      <ul>
        <li><strong>Standard — Fan Courier:</strong> 3–5 zile lucrătoare, gratuită pentru comenzi peste 250 lei.</li>
        <li><strong>Express — Sameday:</strong> livrare a doua zi lucrătoare, cost 25 lei.</li>
      </ul>

      <h2>Drept de retragere (14 zile)</h2>
      <p>
        Conform OUG 34/2014 privind drepturile consumatorilor, ai dreptul de a te retrage din contract, fără
        penalizări și fără a fi nevoit să specifici un motiv, în termen de <strong>14 zile calendaristice</strong> de
        la data primirii produselor. Pentru a-ți exercita dreptul de retragere, ne poți contacta prin pagina de{' '}
        <a href="/contact">Contact</a>.
      </p>

      <h2>Retur în 30 de zile</h2>
      <p>
        Pe lângă dreptul legal de retragere de 14 zile, oferim o perioadă extinsă de retur de 30 de zile de la
        livrare, pentru orice produs nepurtat, cu eticheta originală atașată.
      </p>
      <ul>
        <li>Produsul trebuie să fie nepurtat și în ambalajul original.</li>
        <li>Rambursarea se face prin aceeași metodă de plată folosită la comandă.</li>
        <li>Costurile de retur sunt suportate de client, cu excepția produselor defecte.</li>
      </ul>

      <h2>Comenzi anulate sau modificate</h2>
      <p>
        Ne poți contacta cât mai repede posibil dacă dorești să modifici sau să anulezi o comandă plasată — vom
        încerca să intervenim înainte de expediere.
      </p>
    </ContentPageShell>
  );
}
