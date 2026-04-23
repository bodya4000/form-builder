import { db } from '~/config/db.server';

import type { Form } from '@prisma/client';

export async function findAll(authorId: string): Promise<Form[]> {
  return db.form.findMany({ where: { authorId }, orderBy: { createdAt: 'desc' } });
}

export async function findById(id: string): Promise<Form | null> {
  return db.form.findUnique({ where: { id } });
}

export async function create(data: { title: string; description?: string; fields: unknown; authorId: string }): Promise<Form> {
  return db.form.create({
    data: {
      title: data.title,
      description: data.description,
      fields: data.fields ?? [],
      authorId: data.authorId,
    },
  });
}

export async function update(id: string, data: { title?: string; description?: string; fields?: unknown }): Promise<Form> {
  return db.form.update({
    where: { id },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.fields !== undefined && { fields: data.fields as never }),
    },
  });
}

export async function deleteById(id: string): Promise<void> {
  await db.form.delete({ where: { id } });
}
