import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteHeader from '@/app/components/SiteHeader';
import LoginClient from './LoginClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Autentificare',
  description: 'Autentifică-te în contul tău SEVTEX.',
};

export default function LoginPage() {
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
        <LoginClient />
      </Suspense>
    </>
  );
}
