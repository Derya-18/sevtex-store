import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 });

  const addresses = await prisma.address.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } });
  return NextResponse.json(addresses);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Neautentificat.' }, { status: 401 });

  const body = await request.json();
  const { label, firstName, lastName, phone, street, aptBlock, city, county, postalCode, isDefault } = body ?? {};

  if (!firstName || !lastName || !phone || !street || !city || !county || !postalCode) {
    return NextResponse.json({ error: 'Toate câmpurile obligatorii trebuie completate.' }, { status: 400 });
  }

  if (isDefault) {
    await prisma.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
  }

  const address = await prisma.address.create({
    data: {
      userId: user.id, label: label || null, firstName, lastName, phone,
      street, aptBlock: aptBlock || null, city, county, postalCode,
      isDefault: !!isDefault,
    },
  });

  return NextResponse.json(address);
}
