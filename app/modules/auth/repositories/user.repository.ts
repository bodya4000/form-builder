import { db } from '~/config/db.server';

import type { User } from '@prisma/client';

export async function existsByEmail(email: string): Promise<boolean> {
  const count = await db.user.count({ where: { email } });

  return count > 0;
}

export async function findById(id: string): Promise<User | null> {
  return db.user.findUnique({ where: { id } });
}

export async function findByEmail(email: string): Promise<User | null> {
  return db.user.findUnique({ where: { email } });
}

export async function save(data: { email: string; password: string; role?: string }): Promise<User> {
  return db.user.create({
    data: {
      email: data.email,
      password: data.password,
      role: data.role ?? 'admin',
    },
  });
}
