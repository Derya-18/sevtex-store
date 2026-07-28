import Link from 'next/link';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

export default function NotFound() {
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
      <div
        style={{
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '48px 24px',
          background: 'var(--cream)',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 12vw, 120px)', fontStyle: 'italic', color: 'var(--tan)', lineHeight: 1 }}>404</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 300, color: 'var(--charcoal)', margin: '16px 0' }}>
          Pagina nu a fost <em style={{ fontStyle: 'italic', color: 'var(--bark)' }}>găsită</em>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--earth)', marginBottom: 32, maxWidth: 420 }}>
          Ne pare rău, pagina pe care o cauți nu există sau a fost mutată.
        </p>
        <Link
          href="/"
          style={{
            padding: '15px 32px', background: 'var(--charcoal)', color: 'var(--warm-white)',
            fontSize: 12, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', textDecoration: 'none',
          }}
        >
          Înapoi acasă
        </Link>
      </div>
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
