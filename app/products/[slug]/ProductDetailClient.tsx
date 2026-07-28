'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './ProductDetailClient.module.css';
import SiteHeader from '../../components/SiteHeader';

interface Variant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  quantityOnHand: number;
  lowStockThreshold: number;
}

interface ProductImageEntry {
  bg: string | null;
  url: string | null;
}

interface Product {
  slug: string;
  name: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  badge: string;
  images: ProductImageEntry[];
  variants: Variant[];
}

interface RelatedProduct {
  slug: string;
  name: string;
  category: string;
  price: number;
  bg: string;
  imageUrl: string | null;
}

const CARE_ROWS: [string, string][] = [
  ['Fabric', 'Natural fibres'],
  ['Washing', 'Machine wash 30°C'],
  ['Drying', 'Lay flat to dry'],
  ['Ironing', 'Medium heat'],
  ['Dry clean', 'Not recommended'],
];

const SHIPPING_ROWS: [string, string][] = [
  ['Standard (Fan Courier)', 'Free over 250 lei · 3–5 days'],
  ['Express (Sameday)', '25 lei · next business day'],
  ['Returns window', '30 days from delivery'],
  ['Return condition', 'Unworn, tags attached'],
  ['Refund method', 'Original payment method'],
];

export default function ProductDetailClient({
  product,
  initialWishlisted,
  isLoggedIn,
  related,
}: {
  product: Product;
  initialWishlisted: boolean;
  isLoggedIn: boolean;
  related: RelatedProduct[];
}) {
  const router = useRouter();
  const [curImg, setCurImg] = useState(0);
  const colors = useMemo(() => [...new Set(product.variants.map((v) => v.color))], [product.variants]);
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? '');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [wishlisted, setWishlisted] = useState(initialWishlisted);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [openAcc, setOpenAcc] = useState<string>('desc');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [shake, setShake] = useState(false);

  const sizesForColor = useMemo(
    () => product.variants.filter((v) => v.color === selectedColor),
    [product.variants, selectedColor]
  );
  const currentVariant = useMemo(
    () => sizesForColor.find((v) => v.size === selectedSize) ?? null,
    [sizesForColor, selectedSize]
  );

  function showToast(msg: string, ok = true) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 2800);
  }

  function selectColor(color: string) {
    setSelectedColor(color);
    setSelectedSize(null);
  }

  async function addToCart() {
    if (!currentVariant) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      showToast('Please select a size first', false);
      return;
    }
    setAdding(true);
    try {
      const res = await fetch('/api/cart/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: currentVariant.id, quantity: 1 }),
      });
      if (!res.ok) {
        showToast('Nu s-a putut adăuga produsul.', false);
        return;
      }
      setAdded(true);
      showToast(`${product.name} (${currentVariant.size}) added to cart`);
      setTimeout(() => setAdded(false), 2000);
    } finally {
      setAdding(false);
    }
  }

  async function toggleWish() {
    if (!isLoggedIn) {
      router.push(`/login?redirect=/products/${product.slug}`);
      return;
    }
    const next = !wishlisted;
    setWishlisted(next);
    if (next) {
      await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: product.slug }),
      });
    } else {
      await fetch(`/api/wishlist/${product.slug}`, { method: 'DELETE' });
    }
    showToast(next ? 'Added to wishlist' : 'Removed from wishlist');
  }

  const stock = currentVariant
    ? currentVariant.quantityOnHand === 0
      ? { text: 'Out of stock', low: true }
      : currentVariant.quantityOnHand <= currentVariant.lowStockThreshold
        ? { text: `Only ${currentVariant.quantityOnHand} left`, low: true }
        : { text: 'In stock', low: false }
    : null;

  return (
    <>
      <SiteHeader
        variant="solid"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
        wishlistOnClick={false}
      />

      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span className={styles['breadcrumb-sep']}>›</span>
        <Link href={`/products?cat=${product.category}`}>{product.category}</Link>
        <span className={styles['breadcrumb-sep']}>›</span>
        <span>{product.name}</span>
      </div>

      <div className={styles['product-wrap']}>
        <div className={styles.gallery}>
          <div className={styles.thumbs}>
            {product.images.map((img, i) => (
              <div
                key={i}
                className={`${styles.thumb} ${i === curImg ? styles.active : ''}`}
                onClick={() => setCurImg(i)}
              >
                {img.url ? (
                  <img src={img.url} alt="" className={styles['thumb-bg']} />
                ) : (
                  <div className={`${styles['thumb-bg']} ${styles[img.bg ?? '']}`} />
                )}
              </div>
            ))}
          </div>

          <div className={styles['main-img']}>
            {product.images[curImg]?.url ? (
              <img src={product.images[curImg].url!} alt="" className={styles['main-img-bg']} />
            ) : (
              <div className={`${styles['main-img-bg']} ${styles[product.images[curImg]?.bg ?? '']}`} />
            )}
            {product.badge && <span className={styles['img-badge']}>{product.badge}</span>}
            {product.images.length > 1 && (
              <>
                <button className={`${styles['img-arrow']} ${styles.prev}`} onClick={() => setCurImg((curImg - 1 + product.images.length) % product.images.length)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="1.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button className={`${styles['img-arrow']} ${styles.next}`} onClick={() => setCurImg((curImg + 1) % product.images.length)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="1.5" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </>
            )}
          </div>
        </div>

        <div className={styles['product-info']}>
          <p className={styles['p-eyebrow']}>{product.category}</p>
          <h1 className={styles['p-name']}>{product.name}</h1>

          <div className={styles['p-price-row']}>
            <span className={styles['p-price']}>{product.price} lei</span>
            {product.oldPrice && <span className={styles['p-price-old']}>{product.oldPrice} lei</span>}
            <span className={styles['p-vat']}>incl. VAT</span>
          </div>

          <div className={styles['option-label']}>
            Color <span>{selectedColor}</span>
          </div>
          <div className={styles['color-row']}>
            {colors.map((color) => {
              const hex = product.variants.find((v) => v.color === color)?.colorHex ?? '#ccc';
              const light = ['#FAF8F4', '#E8DFD0', '#FFFFFF'].includes(hex.toUpperCase());
              return (
                <div
                  key={color}
                  className={`${styles.cswatch} ${light ? styles.lt : ''} ${selectedColor === color ? styles.active : ''}`}
                  style={{ background: hex }}
                  title={color}
                  onClick={() => selectColor(color)}
                />
              );
            })}
          </div>

          <div className={styles['option-label']}>
            Size <span>{selectedSize ?? 'Select size'}</span>
          </div>
          <div className={`${styles['size-row']} ${shake ? styles.shake : ''}`}>
            {sizesForColor.map((v) => (
              <button
                key={v.size}
                className={`${styles['sz-btn']} ${selectedSize === v.size ? styles.active : ''} ${v.quantityOnHand === 0 ? styles.sold : ''} ${v.quantityOnHand > 0 && v.quantityOnHand <= v.lowStockThreshold ? styles.low : ''}`}
                disabled={v.quantityOnHand === 0}
                onClick={() => setSelectedSize(v.size)}
              >
                {v.size.replace('EU', '')}
              </button>
            ))}
          </div>
          <span className={styles['size-guide-link']} onClick={() => setSizeGuideOpen(true)}>View size guide</span>

          {stock && (
            <div className={styles['stock-bar']}>
              <div className={`${styles['stock-dot']} ${stock.low ? styles.low : ''}`} />
              <span className={styles['stock-text']}>
                {stock.low && <strong>Low stock</strong>}{!stock.low && <strong>{stock.text}</strong>}{stock.low ? ` — ${stock.text}` : ''}
              </span>
            </div>
          )}

          <div className={styles['cta-row']}>
            <button className={`${styles['btn-atc']} ${added ? styles.added : ''}`} onClick={addToCart} disabled={adding}>
              {added ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
                  Added!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                  Add to Cart
                </>
              )}
            </button>
            <button className={`${styles['btn-wish']} ${wishlisted ? styles.wishlisted : ''}`} onClick={toggleWish} title="Add to wishlist">
              <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'var(--rust)' : 'none'} stroke={wishlisted ? 'var(--rust)' : 'currentColor'} strokeWidth="1.5" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
            </button>
          </div>

          <button className={styles['btn-buy']} onClick={() => router.push('/cart')}>Buy it now</button>

          <div className={styles['delivery-strip']}>
            <div className={styles['del-item']}>
              <svg className={styles['del-icon']} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="1" y="3" width="15" height="13" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
              <div><div className={styles['del-title']}>Free delivery</div><div className={styles['del-sub']}>Orders over 250 lei · 3–5 days</div></div>
            </div>
            <div className={styles['del-item']}>
              <svg className={styles['del-icon']} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg>
              <div><div className={styles['del-title']}>Free returns</div><div className={styles['del-sub']}>30-day hassle-free returns</div></div>
            </div>
            <div className={styles['del-item']}>
              <svg className={styles['del-icon']} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <div><div className={styles['del-title']}>Secure payment</div><div className={styles['del-sub']}>256-bit SSL encryption</div></div>
            </div>
            <div className={styles['del-item']}>
              <svg className={styles['del-icon']} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <div><div className={styles['del-title']}>Quality guarantee</div><div className={styles['del-sub']}>Crafted to last</div></div>
            </div>
          </div>

          <div className={styles.accordion}>
            <AccItem id="desc" label="Description" open={openAcc} setOpen={setOpenAcc}>
              <p>{product.description}</p>
            </AccItem>
            <AccItem id="details" label="Fabric & Care" open={openAcc} setOpen={setOpenAcc}>
              <table>
                <tbody>
                  {CARE_ROWS.map(([k, v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </AccItem>
            <AccItem id="shipping" label="Shipping & Returns" open={openAcc} setOpen={setOpenAcc}>
              <table>
                <tbody>
                  {SHIPPING_ROWS.map(([k, v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </AccItem>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles['section-title']}>You might also <em>like</em></h2>
          <div className={styles['related-grid']}>
            {related.map((p) => (
              <Link href={`/products/${p.slug}`} key={p.slug} className={styles['r-card']}>
                <div className={styles['r-img']}>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt="" className={styles['r-img-bg']} />
                  ) : (
                    <div className={`${styles['r-img-bg']} ${styles[p.bg]}`} />
                  )}
                </div>
                <p className={styles['r-cat']}>{p.category}</p>
                <h3 className={styles['r-name']}>{p.name}</h3>
                <p className={styles['r-price']}>{p.price} lei</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {sizeGuideOpen && (
        <div className={`${styles['modal-overlay']} ${styles.open}`} onClick={() => setSizeGuideOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles['modal-close']} onClick={() => setSizeGuideOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
            <h2 className={styles['modal-title']}><em>Size</em> guide</h2>
            <p style={{ fontSize: 12, color: 'var(--bark)', marginBottom: 20 }}>Measurements in centimetres. When between sizes, size up.</p>
            <table className={styles['sz-table']}>
              <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th><th>Length</th></tr></thead>
              <tbody>
                <tr><td>XS</td><td>86–90</td><td>72–76</td><td>88–92</td><td>70</td></tr>
                <tr><td>S</td><td>90–94</td><td>76–80</td><td>92–96</td><td>72</td></tr>
                <tr><td>M</td><td>94–98</td><td>80–84</td><td>96–100</td><td>74</td></tr>
                <tr><td>L</td><td>98–104</td><td>84–90</td><td>100–106</td><td>76</td></tr>
                <tr><td>XL</td><td>104–110</td><td>90–96</td><td>106–112</td><td>78</td></tr>
                <tr><td>XXL</td><td>110–118</td><td>96–104</td><td>112–120</td><td>80</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {toast && (
        <div className={`${styles.toast} ${styles.show}`} style={{ background: toast.ok ? 'var(--charcoal)' : 'var(--rust)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
          <span>{toast.msg}</span>
        </div>
      )}
    </>
  );
}

function AccItem({
  id, label, open, setOpen, children,
}: {
  id: string;
  label: string;
  open: string;
  setOpen: (id: string) => void;
  children: React.ReactNode;
}) {
  const isOpen = open === id;
  return (
    <div className={styles['acc-item']}>
      <button className={`${styles['acc-trigger']} ${isOpen ? styles.open : ''}`} onClick={() => setOpen(isOpen ? '' : id)}>
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div className={`${styles['acc-body']} ${isOpen ? styles.open : ''}`} style={{ maxHeight: isOpen ? 600 : 0 }}>
        <div className={styles['acc-content']}>{children}</div>
      </div>
    </div>
  );
}
