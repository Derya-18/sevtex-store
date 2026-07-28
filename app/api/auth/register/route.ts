import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, createSession } from '@/lib/auth';
import { mergeGuestCartIntoUser } from '@/lib/cart';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password, firstName, lastName, phone } = body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string' || password.length < 8) {
    return NextResponse.json(
      { error: 'Email valid și o parolă de minim 8 caractere sunt obligatorii.' },
      { status: 400 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return NextResponse.json({ error: 'Există deja un cont cu acest email.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      passwordHash,
      firstName: firstName || null,
      lastName: lastName || null,
      phone: phone || null,
    },
  });

  await createSession(user.id);
  await mergeGuestCartIntoUser(user.id);

  return NextResponse.json({
    user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
  });
}
