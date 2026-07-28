import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteHeader from '@/app/components/SiteHeader';
import RegisterClient from './RegisterClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Creează cont',
  description: 'Creează-ți un cont SEVTEX pentru a-ți urmări comenzile și lista de favorite.',
};

export default function RegisterPage() {
  return (
    <>
      <SiteHeader
        variant="solid"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
      />
      <Suspense fallback={null}>
        <RegisterClient />
      </Suspense>
    </>
  );
}
