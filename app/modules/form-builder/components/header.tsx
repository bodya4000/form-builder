import { Link } from 'react-router';

import { cn } from '~/lib/utils';
import { Button } from '~/ui/button';
import { ArrowLeftIcon } from '~/ui/icons';

type Tab = 'build' | 'preview';

interface BuilderHeaderProps {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
  isSubmitting: boolean;
  onSave: () => void;
}

export function BuilderHeader({ tab, onTabChange, isSubmitting, onSave }: BuilderHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-brand-100 bg-white/80 px-6 py-3 backdrop-blur-sm">
      <Link to="/admin/forms" className="text-gray-400 transition-colors hover:text-brand-600">
        <ArrowLeftIcon />
      </Link>
      <div className="flex items-center gap-3">
        <div className="flex rounded-xl border border-gray-200 p-0.5">
          {(['build', 'preview'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => onTabChange(t)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all',
                tab === t ? 'bg-brand-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700',
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <Button variant="primary" loading={isSubmitting} onClick={onSave} className="text-xs">
          Save
        </Button>
      </div>
    </header>
  );
}
