import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminApi } from '@/lib/auth';

interface VariantInput {
  id?: string;
  size: string;
  color: string;
  colorHex: string;
  sku: string;
  quantityOnHand: number;
  lowStockThreshold: number;
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, status } = await requireAdminApi();
  if (error) return NextResponse.json({ error }, { status });
  const { id } = await params;

  const body = await request.json();
  const { name, slug, description, categoryId, basePrice, compareAtPrice, badge, bg, imageUrl, images, variants } = body as {
    name: string; slug: string; description: string; categoryId: string;
    basePrice: number; compareAtPrice: number | null; badge: string | null; bg: string; imageUrl: string | null;
    images: { url: string | null; bg: string | null }[]; variants: VariantInput[];
  };

  if (!name || !slug || !description || !categoryId || !basePrice || !bg) {
    return NextResponse.json({ error: 'Completează toate câmpurile obligatorii.' }, { status: 400 });
  }
  if (!Array.isArray(variants) || variants.length === 0) {
    return NextResponse.json({ error: 'Adaugă cel puțin o variantă.' }, { status: 400 });
  }

  const existingSlug = await prisma.product.findUnique({ where: { slug } });
  if (existingSlug && existingSlug.id !== id) {
    return NextResponse.json({ error: 'Acest slug este deja folosit.' }, { status: 409 });
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.product.update({
        where: { id },
        data: {
          name,
          slug,
          description,
          categoryId,
          basePrice: Number(basePrice),
          compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
          badge: badge || null,
          bg,
          imageUrl: imageUrl || null,
        },
      });

      // Gallery images have no other FK references, so a full delete+recreate is simplest.
      await tx.productImage.deleteMany({ where: { productId: id } });
      if (images.length > 0) {
        await tx.productImage.createMany({
          data: images.map((img, i) => ({ productId: id, url: img.url, bg: img.url ? null : img.bg, sortOrder: i })),
        });
      }

      const existingVariants = await tx.productVariant.findMany({ where: { productId: id }, select: { id: true } });
      const existingIds = new Set(existingVariants.map((v) => v.id));
      const keptIds = new Set(variants.filter((v) => v.id).map((v) => v.id));
      const removedIds = [...existingIds].filter((vid) => !keptIds.has(vid));

      // CartItem/OrderItem reference variants; clear those out before deleting removed variants.
      if (removedIds.length > 0) {
        await tx.cartItem.deleteMany({ where: { variantId: { in: removedIds } } });
        await tx.orderItem.updateMany({ where: { variantId: { in: removedIds } }, data: { variantId: null } });
        await tx.inventory.deleteMany({ where: { variantId: { in: removedIds } } });
        await tx.productVariant.deleteMany({ where: { id: { in: removedIds } } });
      }

      for (const v of variants) {
        if (v.id && existingIds.has(v.id)) {
          await tx.productVariant.update({
            where: { id: v.id },
            data: { size: v.size, color: v.color, colorHex: v.colorHex, sku: v.sku },
          });
          await tx.inventory.upsert({
            where: { variantId: v.id },
            create: {
              variantId: v.id,
              quantityOnHand: Number(v.quantityOnHand) || 0,
              lowStockThreshold: Number(v.lowStockThreshold) || 3,
            },
            update: {
              quantityOnHand: Number(v.quantityOnHand) || 0,
              lowStockThreshold: Number(v.lowStockThreshold) || 3,
            },
          });
        } else {
          await tx.productVariant.create({
            data: {
              productId: id,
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
            },
          });
        }
      }
    });

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return NextResponse.json({ error: 'SKU duplicat sau combinație mărime/culoare deja existentă.' }, { status: 409 });
    }
    throw err;
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, status } = await requireAdminApi();
  if (error) return NextResponse.json({ error }, { status });
  const { id } = await params;

  const variants = await prisma.productVariant.findMany({ where: { productId: id }, select: { id: true } });
  const variantIds = variants.map((v) => v.id);

  await prisma.$transaction(async (tx) => {
    await tx.cartItem.deleteMany({ where: { variantId: { in: variantIds } } });
    await tx.orderItem.updateMany({ where: { variantId: { in: variantIds } }, data: { variantId: null } });
    await tx.inventory.deleteMany({ where: { variantId: { in: variantIds } } });
    await tx.productVariant.deleteMany({ where: { productId: id } });
    await tx.wishlistItem.deleteMany({ where: { productId: id } });
    await tx.productImage.deleteMany({ where: { productId: id } });
    await tx.product.delete({ where: { id } });
  });

  return NextResponse.json({ ok: true });
}
