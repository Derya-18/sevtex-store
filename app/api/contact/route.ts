import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Toate câmpurile sunt obligatorii.' }, { status: 400 });
  }

  await prisma.contactMessage.create({ data: { name, email, message } });

  return NextResponse.json({ ok: true });
}
