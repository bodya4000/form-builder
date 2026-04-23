import { LoadingIcon, SparklesIcon } from '~/ui/icons';

export function AiMetaLoader() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2.5 text-xs text-brand-600">
      <SparklesIcon className="h-3.5 w-3.5 shrink-0" />
      <span className="flex-1 font-medium">Enhancing with AI…</span>
      <LoadingIcon className="h-3.5 w-3.5 shrink-0" />
    </div>
  );
}
