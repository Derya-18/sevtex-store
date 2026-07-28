import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 });

  const items = await prisma.wishlistItem.findMany({
    where: { userId: user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(
    items.map((i) => ({
      slug: i.product.slug,
      name: i.product.name,
      price: i.product.basePrice,
      oldPrice: i.product.compareAtPrice ?? undefined,
      bg: i.product.bg,
      imageUrl: i.product.imageUrl,
    }))
  );
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Trebuie să te autentifici pentru a salva favorite.' }, { status: 401 });

  const { slug } = await request.json();
  if (!slug) return NextResponse.json({ error: 'slug lipsă.' }, { status: 400 });

  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return NextResponse.json({ error: 'Produsul nu există.' }, { status: 404 });

  await prisma.wishlistItem.upsert({
    where: { userId_productId: { userId: user.id, productId: product.id } },
    update: {},
    create: { userId: user.id, productId: product.id },
  });

  return NextResponse.json({ ok: true });
}
