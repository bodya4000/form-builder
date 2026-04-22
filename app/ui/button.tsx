import { cn } from '~/lib/utils';

import { LoadingIcon } from './icons';

import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'outline';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

export function Button({ variant = 'primary', loading = false, className, children, disabled, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' && 'bg-brand-600 text-white shadow-sm hover:bg-brand-700 active:bg-brand-800',
        variant === 'outline' && 'border border-brand-600 bg-white text-brand-600 hover:bg-brand-50 active:bg-brand-100',
        className,
      )}
    >
      {loading && <LoadingIcon />}
      {children}
    </button>
  );
}
