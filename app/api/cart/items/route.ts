import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resolveCart, getCartWithDetails, serializeCart } from '@/lib/cart';

export async function POST(request: Request) {
  const body = await request.json();
  const { variantId, quantity } = body ?? {};

  if (typeof variantId !== 'string' || typeof quantity !== 'number' || quantity < 1) {
    return NextResponse.json({ error: 'variantId și quantity (>=1) sunt obligatorii.' }, { status: 400 });
  }

  const variant = await prisma.productVariant.findUnique({ where: { id: variantId } });
  if (!variant) {
    return NextResponse.json({ error: 'Varianta de produs nu există.' }, { status: 404 });
  }

  const cart = await resolveCart();

  await prisma.cartItem.upsert({
    where: { cartId_variantId: { cartId: cart.id, variantId } },
    update: { quantity: { increment: quantity } },
    create: { cartId: cart.id, variantId, quantity },
  });

  const full = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(full!));
}
