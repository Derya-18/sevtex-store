import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { sortOrder: 'asc' } },
      variants: { include: { inventory: true } },
    },
  });

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({
    id: product.legacyId,
    slug: product.slug,
    name: product.name,
    cat: product.category.name,
    price: product.basePrice,
    oldPrice: product.compareAtPrice ?? undefined,
    bg: product.bg,
    imageUrl: product.imageUrl,
    badge: product.badge ?? '',
    desc: product.description,
    images: product.images.map((img) => ({ bg: img.bg, url: img.url })),
    variants: product.variants.map((v) => ({
      id: v.id,
      size: v.size,
      color: v.color,
      colorHex: v.colorHex,
      sku: v.sku,
      quantityOnHand: v.inventory?.quantityOnHand ?? 0,
      lowStockThreshold: v.inventory?.lowStockThreshold ?? 0,
    })),
  });
}
