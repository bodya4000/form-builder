import { z } from 'zod';

const BaseFieldSchema = z.object({
  id: z.string().optional(),
  label: z.string().min(1, 'Label is required'),
  placeholder: z.string().optional(),
  required: z.boolean().optional(),
});

const TextFieldSchema = BaseFieldSchema.extend({
  type: z.literal('text'),
  minLength: z.number().int().nonnegative().optional(),
  maxLength: z.number().int().positive().optional(),
});

const NumberFieldSchema = BaseFieldSchema.extend({
  type: z.literal('number'),
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().positive().optional(),
});

const TextareaFieldSchema = BaseFieldSchema.extend({
  type: z.literal('textarea'),
  minLength: z.number().int().nonnegative().optional(),
  maxLength: z.number().int().positive().optional(),
  rows: z.number().int().positive().optional(),
});

export const FormFieldSchema = z.discriminatedUnion('type', [TextFieldSchema, NumberFieldSchema, TextareaFieldSchema]);

export const FormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  fields: z.array(FormFieldSchema),
});

export type FormInput = z.infer<typeof FormSchema>;
