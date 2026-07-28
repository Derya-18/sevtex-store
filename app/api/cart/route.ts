import { NextResponse } from 'next/server';
import { resolveCart, getCartWithDetails, serializeCart } from '@/lib/cart';

export async function GET() {
  const cart = await resolveCart();
  const full = await getCartWithDetails(cart.id);
  return NextResponse.json(serializeCart(full!));
}
