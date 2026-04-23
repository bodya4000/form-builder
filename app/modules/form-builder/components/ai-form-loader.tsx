import { SparklesIcon } from '~/ui/icons';

export function AiFormLoader() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 py-24 text-center">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100">
        <SparklesIcon className="h-8 w-8 animate-pulse text-brand-500" />
        <SparklesIcon className="absolute -right-2 -top-2 h-4 w-4 animate-bounce text-brand-400" />
        <SparklesIcon className="absolute -bottom-1 -left-2 h-3 w-3 animate-ping text-brand-300" />
      </div>
      <p className="text-sm font-semibold text-gray-700">Generating your form…</p>
      <p className="text-xs text-gray-400">AI is crafting the perfect fields for you</p>
    </div>
  );
}
