import { FormSchema } from '~/modules/form-builder/builder.schema';
import type { FormField } from '~/modules/form-builder/builder.types';
import * as formService from '~/modules/form-builder/services/form.service';

import type { Form } from '@prisma/client';

export { FormError } from '~/modules/form-builder/services/form.service';

export interface BuilderResult {
  form?: Form;
  errors?: Record<string, string>;
  serverError?: string;
}

async function parseFormPayload(request: Request): Promise<{ data?: ReturnType<typeof FormSchema.parse>; errors?: Record<string, string> }> {
  const json = await request.json();
  const parsed = FormSchema.safeParse(json);

  if (!parsed.success) {
    const errors: Record<string, string> = {};

    for (const [field, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
      errors[field] = (messages as string[])[0];
    }

    return { errors };
  }

  return { data: parsed.data };
}

export async function handleCreate(request: Request, authorId: string): Promise<BuilderResult> {
  const { data, errors } = await parseFormPayload(request);

  if (errors) return { errors };

  try {
    const form = await formService.create({ ...data!, fields: data!.fields as FormField[], authorId });

    return { form };
  } catch (err) {
    if (err instanceof formService.FormError) return { serverError: err.message };

    throw err;
  }
}

export async function handleUpdate(request: Request, id: string): Promise<BuilderResult> {
  const { data, errors } = await parseFormPayload(request);

  if (errors) return { errors };

  try {
    const form = await formService.update(id, { ...data!, fields: data!.fields as FormField[] });

    return { form };
  } catch (err) {
    if (err instanceof formService.FormError) return { serverError: err.message };

    throw err;
  }
}

export async function handleDelete(id: string): Promise<BuilderResult> {
  try {
    await formService.deleteForm(id);

    return {};
  } catch (err) {
    if (err instanceof formService.FormError) return { serverError: err.message };

    throw err;
  }
}

export async function getFormById(id: string): Promise<Form | null> {
  return formService.findById(id);
}

export async function getAllForms(authorId: string): Promise<Form[]> {
  return formService.findAll(authorId);
}
