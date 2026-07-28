import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import styles from './ContentPage.module.css';

const NAV_LINKS = [
  { label: 'Men', href: '/products?cat=Menswear' },
  { label: 'Women', href: '/products?cat=Womenswear' },
  { label: 'Shoes', href: '/products?cat=Footwear' },
  { label: 'Sale', href: '/products?sale=true' },
  { label: 'About', href: '/about' },
];

const FOOTER_SHOP_LINKS = [
  { label: 'Menswear', href: '/products?cat=Menswear' },
  { label: 'Womenswear', href: '/products?cat=Womenswear' },
  { label: 'Footwear', href: '/products?cat=Footwear' },
  { label: 'New Arrivals', href: '/products' },
  { label: 'Sale', href: '/products?sale=true' },
];

const FOOTER_ABOUT_LINKS = [
  { label: 'Our Story', href: '/about' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Careers', href: '/careers' },
  { label: 'Press', href: '/press' },
];

export default function ContentPageShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader variant="solid" links={NAV_LINKS} />
      <div className={styles.hero}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.wrap}>
        <div className={styles.prose}>{children}</div>
      </div>
      <SiteFooter logoHref="/" shopLinks={FOOTER_SHOP_LINKS} aboutLinks={FOOTER_ABOUT_LINKS} />
    </>
  );
}
