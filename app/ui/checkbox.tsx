import { cn } from '~/lib/utils';

import type { InputHTMLAttributes } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  error?: string;
}

export function Checkbox({ label, error, className, id, ...props }: CheckboxProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2.5">
        <input
          type="checkbox"
          id={inputId}
          {...props}
          className={cn(
            'h-4 w-4 rounded border-gray-300 text-brand-600 transition-colors',
            'focus:ring-2 focus:ring-brand-500 focus:ring-offset-1',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'accent-brand-600',
            className,
          )}
        />
        <span className="select-none text-sm text-gray-700">{label}</span>
      </label>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
