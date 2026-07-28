import Link from 'next/link';
import styles from './SiteFooter.module.css';

type FooterLink = { label: string; href: string };

interface SiteFooterProps {
  logoHref?: string;
  shopLinks: FooterLink[];
  aboutLinks: FooterLink[];
  tiktokHref?: string;
}

const HELP_LINKS: FooterLink[] = [
  { label: 'Size Guide', href: '/size-guide' },
  { label: 'Shipping & Returns', href: '/shipping-returns' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Track Order', href: '/account/orders' },
];

export default function SiteFooter({ logoHref = '/', shopLinks, aboutLinks, tiktokHref = '#' }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div>
          <Link href={logoHref} className={styles.footerLogo}>SEVTEX</Link>
          <p className={styles.footerTagline}>Everyday clothing, thoughtfully made for the life you live.</p>
          <div className={styles.footerSocial}>
            <a href="#" className={styles.socialLink}>ig</a>
            <a href="#" className={styles.socialLink}>fb</a>
            <a href={tiktokHref} className={styles.socialLink}>tt</a>
            <a href="#" className={styles.socialLink}>pi</a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <ul className={styles.footerLinks}>
            {shopLinks.map((l) => (
              <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul className={styles.footerLinks}>
            {HELP_LINKS.map((l) => (
              <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>About</h4>
          <ul className={styles.footerLinks}>
            {aboutLinks.map((l) => (
              <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2025 SEVTEX. All rights reserved.</span>
        <div className={styles.footerLegal}>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/cookie-settings">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
}
