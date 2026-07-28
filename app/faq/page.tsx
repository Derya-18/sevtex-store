import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';

export const metadata: Metadata = {
  title: 'SEVTEX — Întrebări frecvente',
  description: 'Răspunsuri la cele mai frecvente întrebări despre comenzi, livrare și retururi.',
};

const FAQS = [
  {
    q: 'Cât durează livrarea?',
    a: 'Livrarea standard (Fan Courier) durează 3–5 zile lucrătoare și este gratuită pentru comenzi peste 250 lei. Livrarea express (Sameday) ajunge a doua zi lucrătoare, cu un cost de 25 lei.',
  },
  {
    q: 'Pot returna un produs?',
    a: 'Da. Ai la dispoziție 30 de zile de la primirea coletului pentru a returna orice produs nepurtat, cu eticheta atașată. Vezi pagina Livrare & Retururi pentru detalii complete.',
  },
  {
    q: 'Ce metode de plată acceptați?',
    a: 'Momentan interfața de plată suportă Google Pay, Apple Pay și PayPal (integrarea reală cu un procesator de plăți este în curs de implementare).',
  },
  {
    q: 'Cum știu ce mărime să aleg?',
    a: 'Consultă ghidul nostru de mărimi pentru tabele detaliate de măsurători pe categorii (îmbrăcăminte și încălțăminte).',
  },
  {
    q: 'Pot comanda fără cont?',
    a: 'Da, checkout-ul ca vizitator (fără cont) este disponibil pentru toate comenzile. Poți crea un cont oricând pentru a-ți urmări comenzile mai ușor.',
  },
];

export default function FaqPage() {
  return (
    <ContentPageShell eyebrow="Suport" title={<>Întrebări <em>frecvente</em></>}>
      {FAQS.map((item) => (
        <div key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </div>
      ))}
    </ContentPageShell>
  );
}
