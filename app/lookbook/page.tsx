import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import { prisma } from '@/lib/prisma';
import styles from './Lookbook.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Lookbook',
  description: 'Descoperă colecția SEVTEX în imagini — ținute și inspirație pentru fiecare zi.',
};

export default async function LookbookPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
    take: 9,
  });

  return (
    <>
      <SiteHeader
        variant="solid"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
          { label: 'About', href: '/about' },
        ]}
      />

      <div className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>The <em>Lookbook</em></h1>
          <p className={styles.heroSub}>Spring / Summer 2025 — everyday clothing, styled</p>
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent <em>additions</em></h2>
        <div className={styles.grid}>
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className={styles.card}>
              {p.imageUrl ? (
                <img src={p.imageUrl} alt="" className={styles.cardBg} />
              ) : (
                <div className={`${styles.cardBg} ${styles[p.bg]}`} />
              )}
              <div className={styles.cardOverlay} />
              <div className={styles.cardInfo}>
                <p className={styles.cardCat}>{p.category.name}</p>
                <h3 className={styles.cardName}>{p.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter
        logoHref="/"
        shopLinks={[
          { label: 'Menswear', href: '/products?cat=Menswear' },
          { label: 'Womenswear', href: '/products?cat=Womenswear' },
          { label: 'Footwear', href: '/products?cat=Footwear' },
          { label: 'New Arrivals', href: '/products' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
        aboutLinks={[
          { label: 'Our Story', href: '/about' },
          { label: 'Sustainability', href: '/sustainability' },
          { label: 'Careers', href: '/careers' },
          { label: 'Press', href: '/press' },
        ]}
      />
    </>
  );
}
