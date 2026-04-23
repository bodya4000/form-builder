import bcrypt from 'bcryptjs';

import * as userRepo from '~/modules/auth/repositories/user.repository';

import type { User } from '@prisma/client';

const SALT_ROUNDS = 12;

export async function authenticate(email: string, password: string): Promise<User | null> {
  const user = await userRepo.findByEmail(email);

  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password);

  return valid ? user : null;
}

export async function createUser(data: { email: string; password: string; role?: string }): Promise<User> {
  const hashed = await bcrypt.hash(data.password, SALT_ROUNDS);

  return userRepo.save({ email: data.email, password: hashed, role: data.role });
}
