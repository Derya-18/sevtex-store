import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resolveCart, getCartWithDetails, serializeCart } from '@/lib/cart';

async function assertOwnedByCurrentCart(itemId: string) {
  const cart = await resolveCart();
  const item = await prisma.cartItem.findUnique({ where: { id: itemId } });
  if (!item || item.cartId !== cart.id) return null;
  return cart;
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { quantity } = await request.json();

  if (typeof quantity !== 'number' || quantity < 1) {
    return NextResponse.json({ error: 'quantity trebuie să fie >= 1.' }, { status: 400 });
  }

  const cart = await assertOwnedByCurrentCart(id);
  if (!cart) return NextResponse.json({ error: 'Produsul nu a fost găsit în coș.' }, { status: 404 });

  await prisma.cartItem.update({ where: { id }, data: { quantity } });

  const full = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(full!));
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const cart = await assertOwnedByCurrentCart(id);
  if (!cart) return NextResponse.json({ error: 'Produsul nu a fost găsit în coș.' }, { status: 404 });

  await prisma.cartItem.delete({ where: { id } });

  const full = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(full!));
}
