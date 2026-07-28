import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminApi } from '@/lib/auth';

const VALID_STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ orderNumber: string }> }) {
  const { error, status } = await requireAdminApi();
  if (error) return NextResponse.json({ error }, { status });
  const { orderNumber } = await params;

  const body = await request.json();
  const { status: newStatus } = body as { status: string };

  if (!VALID_STATUSES.includes(newStatus)) {
    return NextResponse.json({ error: 'Status invalid.' }, { status: 400 });
  }

  const order = await prisma.order.findUnique({ where: { orderNumber } });
  if (!order) {
    return NextResponse.json({ error: 'Comanda nu a fost găsită.' }, { status: 404 });
  }

  await prisma.order.update({
    where: { orderNumber },
    data: { status: newStatus as typeof order.status },
  });

  return NextResponse.json({ ok: true });
}
