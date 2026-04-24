import { randomUUID } from 'crypto';

import type { FormField } from '~/modules/form-builder/builder.types';
import * as formRepo from '~/modules/form-builder/repositories/form.repository';

import type { Form } from '@prisma/client';

export class FormError extends Error {
  constructor(
    message: string,
    public readonly status: number = 400,
  ) {
    super(message);
    this.name = 'FormError';
  }
}

export async function findAll(authorId: string): Promise<Form[]> {
  return formRepo.findAll(authorId);
}

export async function create(data: { title: string; description?: string; fields: FormField[]; authorId: string }): Promise<Form> {
  const fields = data.fields.map((f) => ({ ...f, id: randomUUID() }));

  return formRepo.create({ ...data, fields });
}

export async function update(id: string, data: { title?: string; description?: string; fields?: FormField[] }): Promise<Form> {
  const existing = await formRepo.findById(id);

  if (!existing) throw new FormError('Form not found', 400);

  let mergedFields: FormField[] | undefined;

  if (data.fields !== undefined) {
    const existingFields = existing.fields as unknown as FormField[];
    const existingById = new Map(existingFields.map((f) => [f.id, f]));

    mergedFields = data.fields.map((incoming) => {
      if (!incoming.id) {
        return { ...incoming, id: randomUUID() };
      }

      if (!existingById.has(incoming.id)) {
        throw new FormError(`Field id "${incoming.id}" does not exist on this form`, 400);
      }

      return { ...existingById.get(incoming.id), ...incoming };
    });
  }

  return formRepo.update(id, { title: data.title, description: data.description, fields: mergedFields });
}

export async function deleteForm(id: string): Promise<void> {
  const existing = await formRepo.findById(id);

  if (!existing) throw new FormError('Form not found', 400);

  await formRepo.deleteById(id);
}

export async function findById(id: string): Promise<Form | null> {
  return formRepo.findById(id);
}
