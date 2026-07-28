import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export const SESSION_COOKIE = 'sevtex_session';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function generateToken() {
  return crypto.randomBytes(32).toString('base64url');
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

// Call from a Route Handler only — cookies() writes aren't allowed during Server
// Component rendering (see Next.js docs on cookies()).
export async function createSession(userId: string) {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await prisma.session.create({ data: { token, userId, expiresAt } });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });

  return token;
}

// Safe to call from Server Components (read-only) and Route Handlers alike.
export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) return null;
  return session;
}

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user ?? null;
}

// Use in Server Components/pages under /account — redirects to /login (preserving the
// intended destination) when there's no valid session.
export async function requireUser(redirectTo: string) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(redirectTo)}`);
  return user;
}

// Use in Server Components/pages under /admin — redirects non-admins to /login (if no
// session) or to / (if logged in but not an admin, so we don't leak that /admin exists).
export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?redirect=/admin');
  if (user.role !== 'ADMIN') redirect('/');
  return user;
}

// Use in Route Handlers under /api/admin/** — returns the admin user, or an error
// description to respond with immediately (Route Handlers can't redirect() a fetch() caller
// the way pages can, so callers should turn this into a JSON 401/403 response).
export async function requireAdminApi() {
  const user = await getCurrentUser();
  if (!user) return { user: null, error: 'Neautentificat.', status: 401 as const };
  if (user.role !== 'ADMIN') return { user: null, error: 'Acces interzis.', status: 403 as const };
  return { user, error: null, status: 200 as const };
}

// Call from a Route Handler only.
export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { token } });
  }
  cookieStore.delete(SESSION_COOKIE);
}
