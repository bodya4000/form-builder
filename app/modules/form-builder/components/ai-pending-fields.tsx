import type { FormField } from '~/modules/form-builder/builder.types';
import { Button } from '~/ui/button';
import { CheckIcon, CrossIcon, SparklesIcon } from '~/ui/icons';

interface AiPendingFieldsProps {
  current: FormField[];
  proposed: FormField[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function AiPendingFields({ current, proposed, onConfirm, onCancel }: AiPendingFieldsProps) {
  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto">
      <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-xs text-brand-700">
        <SparklesIcon className="h-3.5 w-3.5 shrink-0" />
        <span className="font-medium">AI suggestion — review before applying</span>
      </div>

      {current.length > 0 && (
        <section>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-gray-400">Current</p>
          <ul className="flex flex-col gap-1.5 opacity-40">
            {current.map((field) => (
              <li key={field.id} className="rounded-xl border border-gray-200 bg-white px-3 py-2">
                <span className="text-xs font-medium text-gray-600">{field.label}</span>
                <span className="ml-2 rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-400">{field.type}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-brand-500">Proposed</p>
        <ul className="flex flex-col gap-1.5">
          {proposed.map((field, i) => (
            <li key={i} className="rounded-xl border border-brand-200 bg-brand-50 px-3 py-2">
              <span className="text-xs font-medium text-gray-800">{field.label}</span>
              <span className="ml-2 rounded-md bg-brand-100 px-1.5 py-0.5 text-[10px] text-brand-600">{field.type}</span>
              {field.required && <span className="ml-1 text-[10px] text-brand-400">required</span>}
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-auto flex gap-2 border-t border-gray-100 pt-3">
        <Button variant="primary" className="flex-1 gap-1.5 text-xs" onClick={onConfirm}>
          <CheckIcon />
          Apply
        </Button>
        <Button variant="outline" className="flex-1 gap-1.5 text-xs" onClick={onCancel}>
          <CrossIcon />
          Cancel
        </Button>
      </footer>
    </div>
  );
}
