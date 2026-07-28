import type { Metadata } from 'next';
import ContentPageShell from '@/app/components/ContentPageShell';

export const metadata: Metadata = {
  title: 'SEVTEX — Sustenabilitate',
  description: 'Angajamentul SEVTEX pentru materiale naturale și producție responsabilă.',
};

export default function SustainabilityPage() {
  return (
    <ContentPageShell eyebrow="Angajamentul nostru" title={<>Sustenabilitate la <em>SEVTEX</em></>}>
      <h2>Materiale naturale</h2>
      <p>
        Folosim în principal fibre naturale — in, bumbac organic, lână merinos — alese pentru durabilitatea și
        confortul lor, nu pentru costul minim. Materialele naturale se degradează mai bine în timp și au un impact
        de mediu mai mic decât fibrele sintetice.
      </p>

      <h2>Producție în serii mici</h2>
      <p>
        Producem în serii mici alături de atelierele noastre partenere, evitând supraproducția. Când un produs se
        epuizează, rămâne indisponibil până la următoarea serie — nu producem &quot;pe stoc&quot; în exces.
      </p>

      <h2>Parteneri de producție</h2>
      <p>
        Colaborăm cu ateliere mici, de familie, cu care menținem relații pe termen lung. Vizităm personal fiecare
        partener de producție.
      </p>

      <h2>Ambalare responsabilă</h2>
      <p>
        Ambalajele noastre sunt simple și minimale — fără plastic inutil, fără accesorii de unică folosință.
      </p>
    </ContentPageShell>
  );
}
