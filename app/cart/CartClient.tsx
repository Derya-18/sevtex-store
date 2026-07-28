'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './CartClient.module.css';

interface CartItem {
  id: string;
  variantId: string;
  quantity: number;
  size: string;
  color: string;
  productName: string;
  productSlug: string;
  bg: string;
  imageUrl: string | null;
  unitPrice: number;
  oldPrice?: number;
  lineTotal: number;
  quantityOnHand: number;
}

interface CartData {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCode: { code: string } | null;
}

export default function CartClient() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch('/api/cart')
      .then((r) => r.json())
      .then(setCart);
  }, []);

  async function changeQty(itemId: string, delta: number) {
    if (!cart) return;
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) return;
    const quantity = Math.max(1, item.quantity + delta);
    setBusy(true);
    try {
      const res = await fetch(`/api/cart/items/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      setCart(await res.json());
    } finally {
      setBusy(false);
    }
  }

  async function removeItem(itemId: string) {
    setBusy(true);
    try {
      const res = await fetch(`/api/cart/items/${itemId}`, { method: 'DELETE' });
      setCart(await res.json());
    } finally {
      setBusy(false);
    }
  }

  async function applyPromo() {
    if (!promoInput.trim()) return;
    setBusy(true);
    try {
      const res = await fetch('/api/cart/promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPromoMsg({ text: data.error ?? 'Cod invalid', ok: false });
        return;
      }
      setCart(data);
      setPromoMsg({ text: `✓ Codul ${data.promoCode?.code} a fost aplicat`, ok: true });
    } finally {
      setBusy(false);
    }
  }

  if (!cart) {
    return (
      <>
        <nav className={styles.navBar}>
          <Link href="/" className={styles['nav-back']}>Continue shopping</Link>
          <Link href="/" className={styles['nav-logo']}>SEVTEX</Link>
          <div className={styles['nav-secure']}>Secure checkout</div>
        </nav>
      </>
    );
  }

  return (
    <>
      <nav className={styles.navBar}>
        <Link href="/" className={styles['nav-back']}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          Continue shopping
        </Link>
        <Link href="/" className={styles['nav-logo']}>SEVTEX</Link>
        <div className={styles['nav-secure']}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          Secure checkout
        </div>
      </nav>

      <div className={styles['steps-bar']}>
        <div className={`${styles.step} ${styles.active}`}>
          <div className={styles['step-num']}>1</div>
          <span>Cart</span>
        </div>
        <div className={styles.step}>
          <div className={styles['step-num']}>2</div>
          <span>Checkout</span>
        </div>
      </div>

      <div className={styles['page-layout']}>
        <div className={styles['left-panel']}>
          <h1 className={styles['panel-title']}>Your <em>cart</em></h1>

          <div className={styles['cart-items']}>
            {cart.items.length === 0 && (
              <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--tan)', fontFamily: 'var(--font-display)', fontSize: 22, fontStyle: 'italic' }}>
                Your cart is empty
              </div>
            )}
            {cart.items.map((item) => (
              <div className={styles['cart-item']} key={item.id}>
                <div className={styles['item-img']}>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt="" className={styles['item-img-bg']} />
                  ) : (
                    <div className={`${styles['item-img-bg']} ${styles[item.bg]}`} />
                  )}
                </div>
                <div className={styles['item-details']}>
                  <Link href={`/products/${item.productSlug}`} className={styles['item-name']}>{item.productName}</Link>
                  <p className={styles['item-meta']}>
                    <span>Size: {item.size}</span>
                    <span>Color: {item.color}</span>
                  </p>
                  <div className={styles['qty-control']}>
                    <button className={styles['qty-btn']} disabled={busy} onClick={() => changeQty(item.id, -1)}>−</button>
                    <div className={styles['qty-val']}>{item.quantity}</div>
                    <button className={styles['qty-btn']} disabled={busy} onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <div className={styles['item-right']}>
                  <div>
                    {item.oldPrice && <div className={styles['item-price-old']}>{item.oldPrice * item.quantity} lei</div>}
                    <div className={styles['item-price']}>{item.lineTotal} lei</div>
                  </div>
                  <button className={styles['item-remove']} disabled={busy} onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles['promo-row']}>
            <input
              className={styles['promo-input']}
              type="text"
              placeholder="Promo code"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button className={styles['promo-btn']} disabled={busy} onClick={applyPromo}>Apply</button>
          </div>
          {promoMsg && (
            <div style={{ fontSize: 12, color: promoMsg.ok ? 'var(--success)' : 'var(--rust)', marginTop: 4 }}>
              {promoMsg.text}
            </div>
          )}

          {cart.items.length > 0 && (
            <Link href="/checkout" className={styles['btn-checkout']} style={{ marginTop: 32 }}>
              Proceed to Checkout
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          )}
        </div>

        <OrderSummary cart={cart} />
      </div>
    </>
  );
}

export function OrderSummary({ cart, shippingCost = 0 }: { cart: CartData; shippingCost?: number }) {
  const total = cart.total + shippingCost;
  return (
    <div className={styles['right-panel']}>
      <div className={styles['summary-title']}><em>Order</em> summary</div>
      <div className={styles['summary-items']}>
        {cart.items.map((item) => (
          <div className={styles['summary-item']} key={item.id}>
            <div className={styles['summary-img']} style={{ position: 'relative' }}>
              {item.imageUrl ? (
                <img src={item.imageUrl} alt="" className={styles['item-img-bg']} />
              ) : (
                <div className={`${styles['item-img-bg']} ${styles[item.bg]}`} />
              )}
              <div className={styles['summary-qty-badge']}>{item.quantity}</div>
            </div>
            <div className={styles['summary-item-info']}>
              <div className={styles['summary-item-name']}>{item.productName}</div>
              <div className={styles['summary-item-meta']}>{item.size} · {item.color}</div>
            </div>
            <div className={styles['summary-item-price']}>{item.lineTotal} lei</div>
          </div>
        ))}
      </div>
      <hr className={styles['summary-divider']} />
      <div className={styles['summary-row']}>
        <span className={styles['summary-row-label']}>Subtotal</span>
        <span className={styles['summary-row-val']}>{cart.subtotal} lei</span>
      </div>
      {cart.promoCode && (
        <div className={`${styles['summary-row']} ${styles.discount}`}>
          <span className={styles['summary-row-label']}>Promo ({cart.promoCode.code})</span>
          <span className={styles['summary-row-val']}>−{cart.discount} lei</span>
        </div>
      )}
      <div className={`${styles['summary-row']} ${styles.shipping}`}>
        <span className={styles['summary-row-label']}>Shipping</span>
        <span className={styles['summary-row-val']}>{shippingCost === 0 ? 'Free' : `${shippingCost} lei`}</span>
      </div>
      <div className={styles['summary-total']}>
        <span className={styles['total-label']}>Total</span>
        <span className={styles['total-amount']}>{total} <span className={styles['total-currency']}>lei</span></span>
      </div>
      <div className={styles.guarantees}>
        <div className={styles.guarantee}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          Secure 256-bit SSL encryption
        </div>
        <div className={styles.guarantee}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg>
          Free returns within 30 days
        </div>
        <div className={styles.guarantee}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
          Delivery across Romania
        </div>
      </div>
    </div>
  );
}

export type { CartData, CartItem };
