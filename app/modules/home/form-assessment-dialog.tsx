import { useState } from 'react';

import type { FormField, NumberField, TextareaField, TextField } from '~/modules/form-builder/builder.types';
import { Button } from '~/ui/button';
import { Dialog } from '~/ui/dialog';
import { Input } from '~/ui/input';

import type { Form } from '@prisma/client';
import type { FormEvent } from 'react';

interface FormAssessmentDialogProps {
  form: Form | null;
  onClose: () => void;
}

type View = 'fill' | 'summary';

export function FormAssessmentDialog({ form, onClose }: FormAssessmentDialogProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [view, setView] = useState<View>('fill');

  const fields = form ? (form.fields as unknown as FormField[]) : [];

  function handleClose() {
    setValues({});
    setErrors({});
    setView('fill');
    onClose();
  }

  function validate(): boolean {
    const next: Record<string, string> = {};

    for (const field of fields) {
      const raw = values[field.id] ?? '';

      if (field.required && !raw.trim()) {
        next[field.id] = `${field.label} is required`;
        continue;
      }

      if ((field.type === 'text' || field.type === 'textarea') && raw) {
        const f = field as TextField | TextareaField;

        if (f.minLength && raw.length < f.minLength) {
          next[field.id] = `Minimum ${f.minLength} characters`;
        } else if (f.maxLength && raw.length > f.maxLength) {
          next[field.id] = `Maximum ${f.maxLength} characters`;
        }
      }

      if (field.type === 'number' && raw) {
        const f = field as NumberField;
        const num = Number(raw);

        if (f.min !== undefined && num < f.min) {
          next[field.id] = `Minimum value is ${f.min}`;
        } else if (f.max !== undefined && num > f.max) {
          next[field.id] = `Maximum value is ${f.max}`;
        }
      }
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (validate()) {
      setView('summary');
    }
  }

  function setValue(id: string, value: string) {
    setValues((prev) => ({ ...prev, [id]: value }));

    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];

        return next;
      });
    }
  }

  if (!form) return null;

  return (
    <Dialog open={!!form} onClose={handleClose} title={view === 'summary' ? 'Submission Summary' : form.title}>
      {view === 'summary' ? (
        <div className="flex flex-col gap-4">
          {form.description && <p className="text-sm text-gray-500">{form.description}</p>}

          <div className="flex flex-col gap-3">
            {fields.map((field) => (
              <div key={field.id} className="flex flex-col gap-1">
                <span className="text-xs font-medium text-gray-500">{field.label}</span>
                <div className="min-h-[40px] rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5 text-sm text-gray-900">
                  {values[field.id]?.trim() ? (
                    values[field.id]
                  ) : (
                    <span className="italic text-gray-400">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Button variant="primary" className="mt-2 w-full" onClick={handleClose}>
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          {form.description && <p className="text-sm text-gray-500">{form.description}</p>}

          {fields.map((field) => {
            if (field.type === 'text') {
              return (
                <Input
                  key={field.id}
                  label={field.label}
                  placeholder={field.placeholder}
                  required={field.required}
                  type="text"
                  value={values[field.id] ?? ''}
                  onChange={(e) => setValue(field.id, e.target.value)}
                  error={errors[field.id]}
                />
              );
            }

            if (field.type === 'number') {
              return (
                <Input
                  key={field.id}
                  label={field.label}
                  placeholder={field.placeholder}
                  required={field.required}
                  type="number"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={values[field.id] ?? ''}
                  onChange={(e) => setValue(field.id, e.target.value)}
                  error={errors[field.id]}
                />
              );
            }

            if (field.type === 'textarea') {
              return (
                <div key={field.id} className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    {field.label}
                    {field.required && <span className="ml-0.5 text-brand-600">*</span>}
                  </label>
                  <textarea
                    placeholder={field.placeholder}
                    rows={field.rows ?? 4}
                    required={field.required}
                    value={values[field.id] ?? ''}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    className={[
                      'w-full resize-none rounded-xl border px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors duration-150',
                      'focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20',
                      errors[field.id] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200',
                    ].join(' ')}
                  />
                  {errors[field.id] && <p className="text-xs text-red-500">{errors[field.id]}</p>}
                </div>
              );
            }

            return null;
          })}

          {fields.length === 0 && (
            <p className="py-4 text-center text-sm italic text-gray-400">This form has no fields.</p>
          )}

          <Button type="submit" variant="primary" className="mt-2 w-full">
            Submit
          </Button>
        </form>
      )}
    </Dialog>
  );
}
