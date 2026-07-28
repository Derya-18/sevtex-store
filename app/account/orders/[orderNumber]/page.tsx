import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import styles from '../../Account.module.css';

export const metadata: Metadata = {
  title: 'SEVTEX — Detalii comandă',
};

const STATUS_STEPS = ['CONFIRMED', 'SHIPPED', 'DELIVERED'] as const;
const STATUS_LABELS: Record<string, string> = {
  PENDING: 'În așteptare', CONFIRMED: 'Confirmată', SHIPPED: 'Expediată', DELIVERED: 'Livrată', CANCELLED: 'Anulată',
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const user = await requireUser(`/account/orders/${orderNumber}`);

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true, promoCode: true },
  });

  if (!order || order.userId !== user.id) notFound();

  const currentStepIndex = STATUS_STEPS.indexOf(order.status as (typeof STATUS_STEPS)[number]);

  return (
    <div>
      <h1 className={styles.title}>Comanda <em>#{order.orderNumber}</em></h1>
      <p className={styles.subtitle}>
        Plasată pe {new Date(order.createdAt).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      {order.status !== 'CANCELLED' && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, maxWidth: 500 }}>
          {STATUS_STEPS.map((step, i) => (
            <div key={step} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{
                height: 4, background: i <= currentStepIndex ? 'var(--sage)' : 'var(--sand)',
                marginBottom: 8, borderRadius: 2,
              }} />
              <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: i <= currentStepIndex ? 'var(--charcoal)' : 'var(--tan)' }}>
                {STATUS_LABELS[step]}
              </div>
            </div>
          ))}
        </div>
      )}
      {order.status === 'CANCELLED' && (
        <p style={{ color: 'var(--rust)', marginBottom: 32 }}>Această comandă a fost anulată.</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 48 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--bark)', marginBottom: 16 }}>Produse</div>
          {order.items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--sand)' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--charcoal)' }}>{item.productName}</div>
                <div style={{ fontSize: 12, color: 'var(--tan)' }}>{item.size} · {item.color} · × {item.quantity}</div>
              </div>
              <div style={{ fontSize: 14, color: 'var(--charcoal)' }}>{item.unitPrice * item.quantity} lei</div>
            </div>
          ))}

          <div style={{ marginTop: 24, fontSize: 13, color: 'var(--earth)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span>Subtotal</span><span>{order.subtotal} lei</span></div>
            {order.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: 'var(--rust)' }}>
                <span>Promo {order.promoCode ? `(${order.promoCode.code})` : ''}</span><span>−{order.discount} lei</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span>Livrare</span><span>{order.shippingCost === 0 ? 'Gratuită' : `${order.shippingCost} lei`}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 500, fontSize: 15, color: 'var(--charcoal)', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--sand)' }}>
              <span>Total</span><span>{order.total} lei</span>
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--bark)', marginBottom: 16 }}>Adresă de livrare</div>
          <p style={{ fontSize: 13, color: 'var(--earth)', lineHeight: 1.7 }}>
            {order.shipFirstName} {order.shipLastName}<br />
            {order.shipStreet}{order.shipAptBlock ? `, ${order.shipAptBlock}` : ''}<br />
            {order.shipCity}, {order.shipCounty}, {order.shipPostalCode}<br />
            {order.shipPhone}
          </p>
        </div>
      </div>
    </div>
  );
}
