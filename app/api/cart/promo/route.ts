import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resolveCart, getCartWithDetails, serializeCart } from '@/lib/cart';

export async function POST(request: Request) {
  const { code } = await request.json();
  if (typeof code !== 'string' || !code.trim()) {
    return NextResponse.json({ error: 'Cod promoțional lipsă.' }, { status: 400 });
  }

  const promo = await prisma.promoCode.findUnique({ where: { code: code.trim().toUpperCase() } });
  if (!promo || !promo.active || (promo.expiresAt && promo.expiresAt < new Date())) {
    return NextResponse.json({ error: 'Cod promoțional invalid sau expirat.' }, { status: 400 });
  }

  const cart = await resolveCart();
  const full = await getCartWithDetails(cart.id);
  if (promo.minOrderValue && serializeCart(full!).subtotal < promo.minOrderValue) {
    return NextResponse.json(
      { error: `Comandă minimă de ${promo.minOrderValue} lei pentru acest cod.` },
      { status: 400 }
    );
  }

  await prisma.cart.update({ where: { id: cart.id }, data: { promoCodeId: promo.id } });

  const updated = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(updated!));
}

export async function DELETE() {
  const cart = await resolveCart();
  await prisma.cart.update({ where: { id: cart.id }, data: { promoCodeId: null } });
  const full = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(full!));
}
