import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { resolveCart, getCartWithDetails, serializeCart } from '@/lib/cart';

const SHIPPING_COST = { standard: 0, express: 25 } as const;

function generateOrderNumber() {
  const digits = Math.floor(10000 + Math.random() * 90000);
  return `SVX-${digits}`;
}

export async function POST(request: Request) {
  const body = await request.json();
  const {
    firstName, lastName, email, phone,
    street, aptBlock, city, county, postalCode,
    shippingMethod, paymentMethod,
  } = body ?? {};

  if (!firstName || !lastName || !email || !phone || !street || !city || !county || !postalCode) {
    return NextResponse.json({ error: 'Toate câmpurile obligatorii trebuie completate.' }, { status: 400 });
  }
  if (shippingMethod !== 'standard' && shippingMethod !== 'express') {
    return NextResponse.json({ error: 'Metodă de livrare invalidă.' }, { status: 400 });
  }

  const session = await getSession();
  const cart = await resolveCart();
  const full = await getCartWithDetails(cart.id);
  const serialized = serializeCart(full!);

  if (serialized.items.length === 0) {
    return NextResponse.json({ error: 'Coșul este gol.' }, { status: 400 });
  }

  const shippingCost = SHIPPING_COST[shippingMethod as keyof typeof SHIPPING_COST];
  const total = serialized.total + shippingCost;

  // Snapshot prices/promo/shipping into a real Order — never trust a client-submitted total.
  const order = await prisma.$transaction(async (tx) => {
    let orderNumber = generateOrderNumber();
    for (let attempt = 0; attempt < 5; attempt++) {
      const clash = await tx.order.findUnique({ where: { orderNumber } });
      if (!clash) break;
      orderNumber = generateOrderNumber();
    }

    const created = await tx.order.create({
      data: {
        orderNumber,
        userId: session?.userId ?? null,
        guestEmail: session ? null : email,
        status: 'CONFIRMED',
        shipFirstName: firstName,
        shipLastName: lastName,
        shipPhone: phone,
        shipEmail: email,
        shipStreet: street,
        shipAptBlock: aptBlock || null,
        shipCity: city,
        shipCounty: county,
        shipPostalCode: postalCode,
        shippingMethod,
        shippingCost,
        subtotal: serialized.subtotal,
        discount: serialized.discount,
        promoCodeId: full!.promoCodeId,
        total,
        paymentMethod: paymentMethod || null,
        items: {
          create: serialized.items.map((item) => ({
            variantId: item.variantId,
            productName: item.productName,
            size: item.size,
            color: item.color,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
          })),
        },
      },
    });

    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    await tx.cart.update({ where: { id: cart.id }, data: { promoCodeId: null } });

    return created;
  });

  return NextResponse.json({ orderNumber: order.orderNumber });
}
