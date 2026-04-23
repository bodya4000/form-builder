import { parse } from 'cookie';
import { redirect } from 'react-router';

import type { JwtClaims } from '~/modules/auth/services/jwt.service';
import * as jwtService from '~/modules/auth/services/jwt.service';

export async function requireAuth(request: Request): Promise<JwtClaims> {
  const cookieHeader = request.headers.get('Cookie') ?? '';
  const cookies = parse(cookieHeader);
  const token = cookies['token'];

  if (!token) throw redirect('/login');

  try {
    return jwtService.verify(token);
  } catch {
    throw redirect('/login');
  }
}

export function buildAuthCookie(token: string): string {
  return `token=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax`;
}

export function clearAuthCookie(): string {
  return `token=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`;
}
