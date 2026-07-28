import type { Metadata } from 'next';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Checkout',
  description: 'Finalizează comanda ta SEVTEX.',
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
