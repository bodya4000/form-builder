import { Input } from '~/ui/input';
import { Checkbox } from '~/ui/checkbox';
import type { FormField } from '~/modules/form-builder/builder.types';

interface FormPreviewProps {
  title: string;
  description?: string;
  fields: FormField[];
}

export function FormPreview({ title, description, fields }: FormPreviewProps) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title || 'Untitled form'}</h2>
        {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      </div>

      {fields.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No fields to preview yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {fields.map((field) => {
            if (field.type === 'text') {
              return (
                <Input
                  key={field.id}
                  label={field.label}
                  placeholder={field.placeholder}
                  required={field.required}
                  type="text"
                  disabled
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
                  disabled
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
                    disabled
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-400 outline-none"
                  />
                </div>
              );
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
}
