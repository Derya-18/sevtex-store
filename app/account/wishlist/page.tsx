import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import WishlistClient from './WishlistClient';

export const metadata: Metadata = {
  title: 'SEVTEX — Lista de favorite',
};

export default async function WishlistPage() {
  const user = await requireUser('/account/wishlist');
  const items = await prisma.wishlistItem.findMany({
    where: { userId: user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <WishlistClient
      initialItems={items.map((i) => ({
        slug: i.product.slug,
        name: i.product.name,
        price: i.product.basePrice,
        oldPrice: i.product.compareAtPrice ?? undefined,
        bg: i.product.bg,
        imageUrl: i.product.imageUrl,
      }))}
    />
  );
}
