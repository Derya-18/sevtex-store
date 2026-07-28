import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import styles from '../../Admin.module.css';
import ProductForm from '../ProductForm';

export const metadata: Metadata = {
  title: 'SEVTEX Admin — Produs nou',
};

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });

  return (
    <div>
      <h1 className={styles.title}>Produs <em>nou</em></h1>
      <p className={styles.subtitle}>Adaugă un produs nou în catalog</p>
      <ProductForm mode="create" categories={categories} />
    </div>
  );
}
