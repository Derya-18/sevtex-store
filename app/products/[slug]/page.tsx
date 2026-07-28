import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import ProductDetailClient from './ProductDetailClient';

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { slug: true } });
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: 'SEVTEX — Produs negăsit' };
  return {
    title: `SEVTEX — ${product.name}`,
    description: product.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { sortOrder: 'asc' } },
      variants: { include: { inventory: true } },
    },
  });

  if (!product) notFound();

  const user = await getCurrentUser();
  const wishlisted = user
    ? !!(await prisma.wishlistItem.findUnique({
        where: { userId_productId: { userId: user.id, productId: product.id } },
      }))
    : false;

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, NOT: { id: product.id } },
    take: 4,
  });

  return (
    <ProductDetailClient
      product={{
        slug: product.slug,
        name: product.name,
        description: product.description,
        category: product.category.name,
        price: product.basePrice,
        oldPrice: product.compareAtPrice ?? undefined,
        badge: product.badge ?? '',
        images: product.images.length
          ? product.images.map((i) => ({ bg: i.bg, url: i.url }))
          : [{ bg: product.bg, url: product.imageUrl }],
        variants: product.variants.map((v) => ({
          id: v.id,
          size: v.size,
          color: v.color,
          colorHex: v.colorHex,
          quantityOnHand: v.inventory?.quantityOnHand ?? 0,
          lowStockThreshold: v.inventory?.lowStockThreshold ?? 0,
        })),
      }}
      initialWishlisted={wishlisted}
      isLoggedIn={!!user}
      related={related.map((p) => ({ slug: p.slug, name: p.name, category: product.category.name, price: p.basePrice, bg: p.bg, imageUrl: p.imageUrl }))}
    />
  );
}
