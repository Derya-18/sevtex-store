import type { Metadata } from 'next';
import CartClient from './CartClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Cart & Checkout',
  description: 'Your SEVTEX cart and checkout.',
};

export default function Page() {
  return <CartClient />;
}
