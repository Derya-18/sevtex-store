import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/app/generated/prisma/client';

// Shapes the response exactly like the legacy PRODS array in productList.html,
// so the existing client-side filter/sort/render code can keep working unchanged.
function toLegacyShape(product: {
  legacyId: number;
  slug: string;
  name: string;
  description: string;
  basePrice: number;
  compareAtPrice: number | null;
  bg: string;
  imageUrl: string | null;
  badge: string | null;
  category: { name: string };
  variants: { size: string; color: string }[];
}) {
  return {
    id: product.legacyId,
    slug: product.slug,
    name: product.name,
    cat: product.category.name,
    price: product.basePrice,
    oldPrice: product.compareAtPrice ?? undefined,
    bg: product.bg,
    imageUrl: product.imageUrl,
    badge: product.badge ?? '',
    colors: [...new Set(product.variants.map((v) => v.color))],
    sizes: [...new Set(product.variants.map((v) => v.size))],
    desc: product.description,
  };
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const cat = params.get('cat');
  const sizes = params.get('sizes')?.split(',').filter(Boolean) ?? [];
  const colors = params.get('colors')?.split(',').filter(Boolean) ?? [];
  const minP = params.get('minP') ? Number(params.get('minP')) : undefined;
  const maxP = params.get('maxP') ? Number(params.get('maxP')) : undefined;
  const sort = params.get('sort') ?? 'newest';
  const sale = params.get('sale') === 'true';
  const q = params.get('q')?.trim();

  const where: Prisma.ProductWhereInput = {};
  if (cat && cat !== 'all') where.category = { name: cat };
  if (sale) where.compareAtPrice = { not: null };
  if (minP !== undefined || maxP !== undefined) {
    where.basePrice = {};
    if (minP !== undefined) where.basePrice.gte = minP;
    if (maxP !== undefined) where.basePrice.lte = maxP;
  }
  if (sizes.length) where.variants = { some: { size: { in: sizes } } };
  if (colors.length) {
    where.variants = {
      ...(where.variants as object),
      some: { ...((where.variants as { some?: object })?.some ?? {}), color: { in: colors } },
    };
  }
  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ];
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === 'asc' ? { basePrice: 'asc' } : sort === 'desc' ? { basePrice: 'desc' } : { createdAt: 'desc' };

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: { category: true, variants: { select: { size: true, color: true } } },
  });

  let shaped = products.map(toLegacyShape);

  // Faithful port of the legacy "Most popular" pseudo-sort (there's no real popularity
  // data in this prototype — it never claimed to have any — so this keeps behavior identical).
  if (sort === 'popular') {
    shaped = shaped.sort((a, b) => ((b.id * 7) % 11) - ((a.id * 7) % 11));
  }

  return NextResponse.json({ products: shaped, total: shaped.length });
}
