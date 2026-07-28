import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AddressesClient from './AddressesClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Adrese salvate',
};

export default async function AddressesPage() {
  const user = await requireUser('/account/addresses');
  const addresses = await prisma.address.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } });
  return <AddressesClient initialAddresses={addresses} />;
}
