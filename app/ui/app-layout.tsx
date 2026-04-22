
import { cn } from '~/lib/utils';

import { FormIcon } from './icons';

import type { ReactNode } from 'react';

interface AppLayoutProps {
  children: ReactNode;
  headerRight?: ReactNode;
  mainClassName?: string;
}

export function AppLayout({ children, headerRight, mainClassName }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-white to-brand-100">
      <header className="border-b border-brand-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600">
              <FormIcon className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-semibold text-gray-900">Form Builder</span>
          </div>
          {headerRight}
        </div>
      </header>
      <main className={cn('mx-auto max-w-5xl px-6', mainClassName ?? 'py-10')}>{children}</main>
    </div>
  );
}
