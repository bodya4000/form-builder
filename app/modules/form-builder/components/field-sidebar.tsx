import type { FormField, NumberField, TextareaField, TextField } from '~/modules/form-builder/builder.types';
import { Checkbox } from '~/ui/checkbox';
import { Input } from '~/ui/input';

interface FieldSidebarProps {
  field: FormField;
  onChange: (updated: FormField) => void;
}

function patch<T extends FormField>(field: T, changes: Partial<T>): T {
  return { ...field, ...changes };
}

export function FieldSidebar({ field, onChange }: FieldSidebarProps) {
  const base = (
    <>
      <Input
        label="Label"
        value={field.label}
        onChange={(e) => onChange(patch(field, { label: e.target.value } as Partial<FormField>))}
        placeholder="Field label"
      />
      <Input
        label="Placeholder"
        value={field.placeholder ?? ''}
        onChange={(e) => onChange(patch(field, { placeholder: e.target.value } as Partial<FormField>))}
        placeholder="Hint text shown in field"
      />
      <Checkbox
        label="Required"
        checked={field.required ?? false}
        onChange={(e) => onChange(patch(field, { required: e.target.checked } as Partial<FormField>))}
      />
    </>
  );

  if (field.type === 'text') {
    const f = field as TextField;

    return (
      <section className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Text field</h3>
        {base}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min length"
            type="number"
            value={f.minLength ?? ''}
            onChange={(e) => onChange(patch(f, { minLength: e.target.value ? Number(e.target.value) : undefined }))}
            min={0}
          />
          <Input
            label="Max length"
            type="number"
            value={f.maxLength ?? ''}
            onChange={(e) => onChange(patch(f, { maxLength: e.target.value ? Number(e.target.value) : undefined }))}
            min={1}
          />
        </div>
      </section>
    );
  }

  if (field.type === 'number') {
    const f = field as NumberField;

    return (
      <section className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Number field</h3>
        {base}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min"
            type="number"
            value={f.min ?? ''}
            onChange={(e) => onChange(patch(f, { min: e.target.value ? Number(e.target.value) : undefined }))}
          />
          <Input
            label="Max"
            type="number"
            value={f.max ?? ''}
            onChange={(e) => onChange(patch(f, { max: e.target.value ? Number(e.target.value) : undefined }))}
          />
        </div>
        <Input
          label="Step"
          type="number"
          value={f.step ?? ''}
          onChange={(e) => onChange(patch(f, { step: e.target.value ? Number(e.target.value) : undefined }))}
          min={0.01}
        />
      </section>
    );
  }

  if (field.type === 'textarea') {
    const f = field as TextareaField;

    return (
      <section className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Textarea field</h3>
        {base}
        <Input
          label="Rows"
          type="number"
          value={f.rows ?? 4}
          onChange={(e) => onChange(patch(f, { rows: e.target.value ? Number(e.target.value) : undefined }))}
          min={1}
          max={20}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min length"
            type="number"
            value={f.minLength ?? ''}
            onChange={(e) => onChange(patch(f, { minLength: e.target.value ? Number(e.target.value) : undefined }))}
            min={0}
          />
          <Input
            label="Max length"
            type="number"
            value={f.maxLength ?? ''}
            onChange={(e) => onChange(patch(f, { maxLength: e.target.value ? Number(e.target.value) : undefined }))}
            min={1}
          />
        </div>
      </section>
    );
  }

  return null;
}
