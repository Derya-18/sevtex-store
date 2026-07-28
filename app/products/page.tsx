import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'SEVTEX — All Products',
  description: 'Browse the full SEVTEX catalogue — menswear, womenswear and footwear.',
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ProductsClient />
    </Suspense>
  );
}
