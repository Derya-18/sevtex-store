import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Everyday Clothing',
  description: 'Thoughtfully made everyday clothing — menswear, womenswear and footwear.',
};

export default function Page() {
  return <HomeClient />;
}
