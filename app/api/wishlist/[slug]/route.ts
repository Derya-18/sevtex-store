import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function DELETE(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 });

  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return NextResponse.json({ error: 'Produsul nu există.' }, { status: 404 });

  await prisma.wishlistItem.deleteMany({ where: { userId: user.id, productId: product.id } });
  return NextResponse.json({ ok: true });
}

// Also expose a GET here so a page can cheaply check "is this product wishlisted?".
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ wishlisted: false });

  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return NextResponse.json({ wishlisted: false });

  const item = await prisma.wishlistItem.findUnique({
    where: { userId_productId: { userId: user.id, productId: product.id } },
  });
  return NextResponse.json({ wishlisted: !!item });
}
