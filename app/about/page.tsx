import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Our Story',
  description: 'The story behind SEVTEX — our values, our process, our team.',
};

export default function Page() {
  return <AboutClient />;
}
