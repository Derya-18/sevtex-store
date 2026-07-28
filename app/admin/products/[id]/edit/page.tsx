import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import styles from '../../../Admin.module.css';
import ProductForm from '../../ProductForm';

export const metadata: Metadata = {
  title: 'SEVTEX Admin — Editează produs',
};

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        variants: { include: { inventory: true } },
      },
    }),
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
  ]);

  if (!product) notFound();

  const initial = {
    name: product.name,
    slug: product.slug,
    description: product.description,
    categoryId: product.categoryId,
    basePrice: product.basePrice,
    compareAtPrice: product.compareAtPrice,
    badge: product.badge ?? '',
    mainImage: { url: product.imageUrl, bg: product.imageUrl ? null : product.bg },
    images: product.images.map((img) => ({ url: img.url, bg: img.url ? null : img.bg })),
    variants: product.variants.map((v) => ({
      id: v.id,
      size: v.size,
      color: v.color,
      colorHex: v.colorHex,
      sku: v.sku,
      quantityOnHand: v.inventory?.quantityOnHand ?? 0,
      lowStockThreshold: v.inventory?.lowStockThreshold ?? 3,
    })),
  };

  return (
    <div>
      <h1 className={styles.title}>Editează <em>produs</em></h1>
      <p className={styles.subtitle}>{product.name}</p>
      <ProductForm mode="edit" productId={product.id} categories={categories} initial={initial} />
    </div>
  );
}
