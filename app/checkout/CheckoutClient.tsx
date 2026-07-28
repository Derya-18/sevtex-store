'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '@/app/cart/CartClient.module.css';
import { OrderSummary, type CartData } from '@/app/cart/CartClient';

const CITIES = [
  'București', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Brașov', 'Constanța',
  'Craiova', 'Sibiu', 'Oradea', 'Galați', 'Ploiești', 'Pitești',
];

const COUNTIES = [
  'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani',
  'Brăila', 'Brașov', 'București', 'Buzău', 'Călărași', 'Caraș-Severin',
  'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
  'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș',
  'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Sălaj', 'Satu Mare',
  'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea',
];

type PayMethod = 'gpay' | 'apay' | 'paypal';

export default function CheckoutClient() {
  const router = useRouter();
  const [cart, setCart] = useState<CartData | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [aptBlock, setAptBlock] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [county, setCounty] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [payMethod, setPayMethod] = useState<PayMethod | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/cart')
      .then((r) => r.json())
      .then((data: CartData) => {
        setCart(data);
        if (data.items.length === 0) router.replace('/cart');
      });
  }, [router]);

  const shippingCost = shippingMethod === 'express' ? 25 : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!termsAccepted) {
      setError('Trebuie să accepți Termenii și Condițiile pentru a continua.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName, lastName, email, phone,
          street, aptBlock, city, county, postalCode,
          shippingMethod, paymentMethod: payMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'A apărut o eroare la plasarea comenzii.');
        return;
      }
      router.push(`/checkout/success/${data.orderNumber}`);
    } finally {
      setSubmitting(false);
    }
  }

  if (!cart) return null;

  return (
    <>
      <nav className={styles.navBar}>
        <Link href="/cart" className={styles['nav-back']}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          Back to cart
        </Link>
        <Link href="/" className={styles['nav-logo']}>SEVTEX</Link>
        <div className={styles['nav-secure']}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          Secure checkout
        </div>
      </nav>

      <div className={styles['steps-bar']}>
        <Link href="/cart" className={`${styles.step} ${styles.done}`}>
          <div className={styles['step-num']}>✓</div>
          <span>Cart</span>
        </Link>
        <div className={`${styles.step} ${styles.active}`}>
          <div className={styles['step-num']}>2</div>
          <span>Checkout</span>
        </div>
      </div>

      <div className={styles['page-layout']}>
        <div className={styles['left-panel']}>
          <h1 className={styles['panel-title']}>Your <em>details</em></h1>

          {error && <p style={{ color: 'var(--rust)', fontSize: 13, marginBottom: 16 }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className={styles['field-group-title']}>Contact information</div>
            <div className={`${styles['form-row']} ${styles['cols-2']}`}>
              <div className={styles.field}><label>First name</label><input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Maria" /></div>
              <div className={styles.field}><label>Last name</label><input required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Popescu" /></div>
            </div>
            <div className={styles['form-row']}>
              <div className={styles.field}><label>Email address</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="maria@example.ro" /></div>
            </div>
            <div className={styles['form-row']}>
              <div className={styles.field}><label>Phone number</label><input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+40 7xx xxx xxx" /></div>
            </div>
            <label className={styles['checkbox-row']}>
              <div className={`${styles['custom-checkbox']} ${newsletter ? styles.checked : ''}`} onClick={() => setNewsletter(!newsletter)} />
              <span className={styles['checkbox-label']}>Keep me updated with new arrivals and exclusive offers</span>
            </label>

            <div className={styles['field-group-title']}>Delivery address</div>
            <div className={styles['form-row']}>
              <div className={styles.field}><label>Street address</label><input required value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Strada Florilor 12" /></div>
            </div>
            <div className={`${styles['form-row']} ${styles['cols-2']}`}>
              <div className={styles.field}><label>Apartment / Block</label><input value={aptBlock} onChange={(e) => setAptBlock(e.target.value)} placeholder="Bl. A2, Sc. 1, Ap. 5" /></div>
              <div className={styles.field}><label>Postal code</label><input required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="010001" /></div>
            </div>
            <div className={`${styles['form-row']} ${styles['cols-2']}`}>
              <div className={styles.field}>
                <label>City</label>
                <select required value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="">Select city</option>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>County (Județ)</label>
                <select required value={county} onChange={(e) => setCounty(e.target.value)}>
                  <option value="">Select county</option>
                  {COUNTIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className={styles['form-row']}>
              <div className={styles.field}>
                <label>Country</label>
                <select disabled style={{ opacity: 0.6, cursor: 'not-allowed' }}><option>Romania</option></select>
              </div>
            </div>

            <div className={styles['field-group-title']}>Shipping method</div>
            <div className={styles['shipping-options']}>
              <label className={`${styles['shipping-opt']} ${shippingMethod === 'standard' ? styles.selected : ''}`} onClick={() => setShippingMethod('standard')}>
                <input type="radio" name="shipping" checked={shippingMethod === 'standard'} readOnly />
                <div className={styles['radio-dot']} />
                <div className={styles['ship-info']}>
                  <div className={styles['ship-name']}>Standard Delivery — Fan Courier</div>
                  <div className={styles['ship-eta']}>3–5 business days</div>
                </div>
                <span className={`${styles['ship-price']} ${styles['ship-free']}`}>Free</span>
              </label>
              <label className={`${styles['shipping-opt']} ${shippingMethod === 'express' ? styles.selected : ''}`} onClick={() => setShippingMethod('express')}>
                <input type="radio" name="shipping" checked={shippingMethod === 'express'} readOnly />
                <div className={styles['radio-dot']} />
                <div className={styles['ship-info']}>
                  <div className={styles['ship-name']}>Express Delivery — Sameday</div>
                  <div className={styles['ship-eta']}>Next business day</div>
                </div>
                <span className={styles['ship-price']}>25 lei</span>
              </label>
            </div>

            <div className={styles['field-group-title']}>Payment method</div>
            <div className={styles['pay-methods']}>
              <div className={`${styles['pay-method']} ${payMethod === 'gpay' ? styles.selected : ''}`} onClick={() => setPayMethod('gpay')}>
                <div className={styles.gpay}>
                  <span className={styles['gpay-g']}>G</span><span className={styles['gpay-o']}>o</span><span className={styles['gpay-o2']}>o</span><span className={styles['gpay-g2']}>g</span><span className={styles['gpay-o']}>l</span><span className={styles['gpay-o2']}>e</span>
                </div>
                <div className={styles['pay-label']}>Google Pay</div>
              </div>
              <div className={`${styles['pay-method']} ${payMethod === 'apay' ? styles.selected : ''}`} onClick={() => setPayMethod('apay')}>
                <div className={styles.apay}> Pay</div>
                <div className={styles['pay-label']}>Apple Pay</div>
              </div>
              <div className={`${styles['pay-method']} ${payMethod === 'paypal' ? styles.selected : ''}`} onClick={() => setPayMethod('paypal')}>
                <div className={styles.ppay}><span className={styles['ppay-p']}>Pay</span><span className={styles['ppay-a']}>Pal</span></div>
                <div className={styles['pay-label']}>PayPal</div>
              </div>
            </div>

            <label className={styles['checkbox-row']} style={{ marginTop: 24 }}>
              <div className={`${styles['custom-checkbox']} ${termsAccepted ? styles.checked : ''}`} onClick={() => setTermsAccepted(!termsAccepted)} />
              <span className={styles['checkbox-label']}>
                I agree to SEVTEX&apos;s <Link href="/terms" style={{ color: 'var(--bark)' }}>Terms &amp; Conditions</Link> and <Link href="/privacy-policy" style={{ color: 'var(--bark)' }}>Privacy Policy</Link>
              </span>
            </label>

            <button type="submit" className={styles['btn-checkout']} disabled={submitting}>
              {submitting ? 'Placing order...' : 'Place Order'}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
            </button>

            <p style={{ fontSize: 11, color: 'var(--tan)', textAlign: 'center', marginTop: 16, lineHeight: 1.6 }}>
              By placing your order you agree to our terms. Your payment is processed securely.
            </p>
          </form>
        </div>

        <OrderSummary cart={cart} shippingCost={shippingCost} />
      </div>
    </>
  );
}
