import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, createSession } from '@/lib/auth';
import { mergeGuestCartIntoUser } from '@/lib/cart';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return NextResponse.json({ error: 'Email și parolă sunt obligatorii.' }, { status: 400 });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

  // Same generic error for "no such user" and "wrong password" — don't leak which one it is.
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: 'Email sau parolă incorectă.' }, { status: 401 });
  }

  await createSession(user.id);
  await mergeGuestCartIntoUser(user.id);

  return NextResponse.json({
    user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role },
  });
}
