import type { RefObject } from 'react';

import type { FormField } from '~/modules/form-builder/builder.types';
import { Button } from '~/ui/button';
import { SparklesIcon } from '~/ui/icons';
import { Input } from '~/ui/input';

import { AiMetaLoader } from './ai-meta-loader';
import { BuilderCanvas } from './builder-canvas';

interface BuilderSidebarProps {
  title: string;
  description: string;
  onTitleChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  onAiMeta: () => void;
  onAiForm: () => void;
  isAiMetaLoading: boolean;
  isAiFormLoading: boolean;
  pendingMeta: { title: string; description: string } | null;
  onConfirmMeta: () => void;
  onCancelMeta: () => void;
  fields: FormField[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onFieldsChange: (fields: FormField[]) => void;
  promptRef: RefObject<HTMLTextAreaElement | null>;
}

export function BuilderSidebar({
  title,
  description,
  onTitleChange,
  onDescriptionChange,
  onAiMeta,
  onAiForm,
  isAiMetaLoading,
  isAiFormLoading,
  pendingMeta,
  onConfirmMeta,
  onCancelMeta,
  fields,
  selectedId,
  onSelect,
  onFieldsChange,
  promptRef,
}: BuilderSidebarProps) {
  return (
    <aside className="flex w-72 shrink-0 flex-col gap-4 overflow-y-auto border-r border-brand-100 bg-white p-4">
      <section className="flex flex-col gap-3">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input
              label="Title"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Untitled form"
              disabled={isAiMetaLoading || !!pendingMeta}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={onAiMeta}
            disabled={isAiMetaLoading}
            className="mb-0.5 shrink-0 px-2.5 py-2.5"
            title="Enhance with AI"
          >
            <SparklesIcon className="h-4 w-4 text-brand-500" />
          </Button>
        </div>

        {isAiMetaLoading ? (
          <AiMetaLoader />
        ) : pendingMeta ? (
          <div className="flex flex-col gap-2">
            <div className="rounded-xl border border-brand-200 bg-brand-50 px-3 py-2.5 text-xs">
              <p className="font-semibold text-gray-800">{pendingMeta.title}</p>
              {pendingMeta.description && <p className="mt-1 text-gray-500">{pendingMeta.description}</p>}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="primary" className="flex-1 text-xs" onClick={onConfirmMeta}>
                Apply
              </Button>
              <Button type="button" variant="outline" className="flex-1 text-xs" onClick={onCancelMeta}>
                Discard
              </Button>
            </div>
          </div>
        ) : (
          <Input
            label="Description"
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Describe your form (optional)"
          />
        )}
      </section>

      <section className="flex flex-col gap-2 rounded-xl border border-brand-100 bg-brand-50/60 p-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-600">
          <SparklesIcon className="h-3.5 w-3.5" />
          Generate form with AI
        </p>
        <textarea
          ref={promptRef}
          placeholder="Describe the form you need, e.g. 'A job application with name, experience, and cover letter'"
          className="w-full resize-none rounded-xl border border-brand-200 bg-white px-3 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          rows={3}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) onAiForm();
          }}
        />
        <Button type="button" variant="outline" className="w-full gap-1.5 text-xs" onClick={onAiForm} loading={isAiFormLoading}>
          <SparklesIcon className="h-3.5 w-3.5 text-brand-500" />
          Generate
        </Button>
      </section>

      <div className="flex-1">
        <BuilderCanvas fields={fields} selectedId={selectedId} onSelect={onSelect} onFieldsChange={onFieldsChange} />
      </div>
    </aside>
  );
}
