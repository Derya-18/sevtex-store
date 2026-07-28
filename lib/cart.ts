import crypto from 'crypto';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const GUEST_COOKIE = 'sevtex_guest';
const GUEST_TTL_MS = 90 * 24 * 60 * 60 * 1000; // 90 days

function generateToken() {
  return crypto.randomBytes(32).toString('base64url');
}

// Resolves (and creates if needed) the current cart — the logged-in user's cart if a
// session exists, otherwise a guest cart identified by the sevtex_guest cookie.
// Call from a Route Handler only (it may set the guest cookie).
export async function resolveCart() {
  const session = await getSession();

  if (session) {
    const existing = await prisma.cart.findFirst({ where: { userId: session.userId } });
    if (existing) return existing;
    return prisma.cart.create({ data: { userId: session.userId } });
  }

  const cookieStore = await cookies();
  let guestToken = cookieStore.get(GUEST_COOKIE)?.value;

  if (guestToken) {
    const existing = await prisma.cart.findUnique({ where: { guestToken } });
    if (existing) return existing;
  }

  guestToken = generateToken();
  cookieStore.set(GUEST_COOKIE, guestToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(Date.now() + GUEST_TTL_MS),
  });

  return prisma.cart.create({ data: { guestToken } });
}

// Called right after a successful login/register. Folds a guest cart (if the
// sevtex_guest cookie points to one) into the now-authenticated user's cart.
export async function mergeGuestCartIntoUser(userId: string) {
  const cookieStore = await cookies();
  const guestToken = cookieStore.get(GUEST_COOKIE)?.value;
  if (!guestToken) return;

  const guestCart = await prisma.cart.findUnique({
    where: { guestToken },
    include: { items: true },
  });
  if (!guestCart) {
    cookieStore.delete(GUEST_COOKIE);
    return;
  }

  const userCart = await prisma.cart.findFirst({ where: { userId } });

  if (!userCart) {
    await prisma.cart.update({
      where: { id: guestCart.id },
      data: { userId, guestToken: null },
    });
  } else {
    for (const item of guestCart.items) {
      await prisma.cartItem.upsert({
        where: { cartId_variantId: { cartId: userCart.id, variantId: item.variantId } },
        update: { quantity: { increment: item.quantity } },
        create: { cartId: userCart.id, variantId: item.variantId, quantity: item.quantity },
      });
    }
    await prisma.cart.delete({ where: { id: guestCart.id } });
  }

  cookieStore.delete(GUEST_COOKIE);
}

export async function getCartWithDetails(cartId: string) {
  return prisma.cart.findUnique({
    where: { id: cartId },
    include: {
      items: {
        include: {
          variant: { include: { product: true, inventory: true } },
        },
        orderBy: { createdAt: 'asc' },
      },
      promoCode: true,
    },
  });
}

type CartWithDetails = NonNullable<Awaited<ReturnType<typeof getCartWithDetails>>>;

// Shapes the DB cart into what the cart/checkout UI actually consumes — flat line
// items with everything needed to render (name, size, color, price, stock) plus
// computed subtotal/discount/total. Shipping cost is decided at checkout, not here.
export function serializeCart(cart: CartWithDetails) {
  const items = cart.items.map((item) => ({
    id: item.id,
    variantId: item.variantId,
    quantity: item.quantity,
    size: item.variant.size,
    color: item.variant.color,
    colorHex: item.variant.colorHex,
    productName: item.variant.product.name,
    productSlug: item.variant.product.slug,
    bg: item.variant.product.bg,
    imageUrl: item.variant.product.imageUrl,
    unitPrice: item.variant.product.basePrice,
    oldPrice: item.variant.product.compareAtPrice ?? undefined,
    lineTotal: item.variant.product.basePrice * item.quantity,
    quantityOnHand: item.variant.inventory?.quantityOnHand ?? 0,
  }));

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);

  let discount = 0;
  let promoValid = false;
  if (cart.promoCode && cart.promoCode.active) {
    const meetsMin = !cart.promoCode.minOrderValue || subtotal >= cart.promoCode.minOrderValue;
    const notExpired = !cart.promoCode.expiresAt || cart.promoCode.expiresAt > new Date();
    if (meetsMin && notExpired) {
      promoValid = true;
      if (cart.promoCode.percentOff) discount = Math.round((subtotal * cart.promoCode.percentOff) / 100);
      else if (cart.promoCode.amountOff) discount = Math.min(cart.promoCode.amountOff, subtotal);
    }
  }

  return {
    id: cart.id,
    items,
    subtotal,
    discount,
    total: subtotal - discount,
    promoCode: promoValid ? { code: cart.promoCode!.code } : null,
  };
}
