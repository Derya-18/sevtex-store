import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminApi } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const { error, status } = await requireAdminApi();
  if (error) return NextResponse.json({ error }, { status });

  const body = await request.json();
  const { name, slug, description, categoryId, basePrice, compareAtPrice, badge, bg, imageUrl, images, variants } = body as {
    name: string; slug: string; description: string; categoryId: string;
    basePrice: number; compareAtPrice: number | null; badge: string | null; bg: string; imageUrl: string | null;
    images: { url: string | null; bg: string | null }[];
    variants: { size: string; color: string; colorHex: string; sku: string; quantityOnHand: number; lowStockThreshold: number }[];
  };

  if (!name || !slug || !description || !categoryId || !basePrice || !bg) {
    return NextResponse.json({ error: 'Completează toate câmpurile obligatorii.' }, { status: 400 });
  }
  if (!Array.isArray(variants) || variants.length === 0) {
    return NextResponse.json({ error: 'Adaugă cel puțin o variantă.' }, { status: 400 });
  }

  const existingSlug = await prisma.product.findUnique({ where: { slug } });
  if (existingSlug) {
    return NextResponse.json({ error: 'Acest slug este deja folosit.' }, { status: 409 });
  }

  const maxLegacy = await prisma.product.aggregate({ _max: { legacyId: true } });
  const legacyId = (maxLegacy._max.legacyId ?? 0) + 1;

  try {
    const product = await prisma.product.create({
      data: {
        legacyId,
        name,
        slug,
        description,
        categoryId,
        basePrice: Number(basePrice),
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
        badge: badge || null,
        bg,
        imageUrl: imageUrl || null,
        images: {
          create: images.map((img, i) => ({ url: img.url, bg: img.url ? null : img.bg, sortOrder: i })),
        },
        variants: {
          create: variants.map((v) => ({
            size: v.size,
            color: v.color,
            colorHex: v.colorHex,
            sku: v.sku,
            inventory: {
              create: {
                quantityOnHand: Number(v.quantityOnHand) || 0,
                lowStockThreshold: Number(v.lowStockThreshold) || 3,
              },
            },
          })),
        },
      },
    });
    return NextResponse.json({ id: product.id }, { status: 201 });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return NextResponse.json({ error: 'SKU duplicat sau combinație mărime/culoare deja existentă.' }, { status: 409 });
    }
    throw err;
  }
}
