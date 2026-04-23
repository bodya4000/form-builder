import { askAi } from '~/lib/ai';
import { buildGenerateFormPrompt } from '~/modules/form-builder/prompts/generate-form.prompt';
import { buildSupplementMetaPrompt } from '~/modules/form-builder/prompts/supplement-meta.prompt';

import type { FormField } from '../builder.types';

export interface FormMeta {
  title: string;
  description: string;
}

export interface GeneratedForm extends FormMeta {
  fields: FormField[];
}

function parseJson<T>(raw: string): T {
  const cleaned = raw.replace(/```json|```/g, '').trim();

  return JSON.parse(cleaned) as T;
}

export async function supplementFormMeta(partial: { title?: string; description?: string }): Promise<FormMeta> {
  const prompt = buildSupplementMetaPrompt(partial);
  const raw = await askAi(prompt);

  return parseJson<FormMeta>(raw);
}

export async function generateFormFromMessage(message: string): Promise<GeneratedForm> {
  const prompt = buildGenerateFormPrompt(message);
  const raw = await askAi(prompt);

  return parseJson<GeneratedForm>(raw);
}
