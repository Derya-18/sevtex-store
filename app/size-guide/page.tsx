import type { Metadata } from 'next';
import SizeGuideClient from './SizeGuideClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Size Guide',
  description: 'Find your perfect fit — menswear, womenswear and footwear size charts.',
};

export default function Page() {
  return <SizeGuideClient />;
}
