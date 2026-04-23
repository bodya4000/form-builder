'use client';

import { useEffect, useState } from 'react';
import { Link, useFetcher } from 'react-router';

import { cn } from '~/lib/utils';
import type { FormField } from '~/modules/form-builder/builder.types';
import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { ArrowLeftIcon, PencilIcon } from '~/ui/icons';
import { Input } from '~/ui/input';
import { Toaster, useToast } from '~/ui/toast';

import { BuilderCanvas } from './builder-canvas';
import { FieldSidebar } from './field-sidebar';
import { FormPreview } from './form-preview';

interface FormBuilderPageProps {
  formId?: string;
  initialTitle?: string;
  initialDescription?: string;
  initialFields?: FormField[];
}

type Tab = 'build' | 'preview';

export function FormBuilderPage({ formId, initialTitle = '', initialDescription = '', initialFields = [] }: FormBuilderPageProps) {
  const fetcher = useFetcher();
  const { toasts, addToast, dismiss } = useToast();

  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [fields, setFields] = useState<FormField[]>(initialFields);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('build');

  const selectedField = fields.find((f) => f.id === selectedId) ?? null;
  const isSubmitting = fetcher.state !== 'idle';

  const serverError = fetcher.data?.errors?.title;

  useEffect(() => {
    if (serverError && !isSubmitting) addToast(serverError);
  }, [serverError, isSubmitting]);

  function handleFieldChange(updated: FormField) {
    setFields((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
  }

  function handleSave() {
    const payload: Record<string, unknown> = { title, description, fields };

    fetcher.submit(payload as never, {
      method: formId ? 'PUT' : 'POST',
      encType: 'application/json',
      action: formId ? `/admin/forms/${formId}` : '/admin/forms/new',
    });
  }

  return (
    <div className="flex h-screen flex-col bg-linear-to-br from-white to-brand-50">
      <header className="flex shrink-0 items-center justify-between border-b border-brand-100 bg-white/80 px-6 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Link to="/admin/forms" className="text-gray-400 hover:text-brand-600 transition-colors">
            <ArrowLeftIcon />
          </Link>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled form"
            className="text-base font-semibold text-gray-900 outline-none bg-transparent placeholder-gray-400 focus:placeholder-gray-300 min-w-0 w-48"
          />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl border border-gray-200 p-0.5">
            {(['build', 'preview'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all',
                  tab === t ? 'bg-brand-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700',
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Button variant="primary" loading={isSubmitting} onClick={handleSave} className="text-xs">
            Save
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {tab === 'build' ? (
          <>
            <aside className="flex w-72 shrink-0 flex-col gap-4 overflow-y-auto border-r border-brand-100 bg-white p-4">
              <div className="flex flex-col gap-3">
                <Input
                  label="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your form (optional)"
                />
              </div>
              <div className="flex-1">
                <BuilderCanvas fields={fields} selectedId={selectedId} onSelect={setSelectedId} onFieldsChange={setFields} />
              </div>
            </aside>

            <main className="flex flex-1 items-start justify-center overflow-y-auto p-8">
              {selectedField ? (
                <Card className="w-full max-w-sm">
                  <FieldSidebar field={selectedField} onChange={handleFieldChange} />
                </Card>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-24">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
                    <PencilIcon />
                  </div>
                  <p className="text-sm font-medium text-gray-500">Select a field to edit its settings</p>
                </div>
              )}
            </main>
          </>
        ) : (
          <main className="flex flex-1 justify-center overflow-y-auto p-8">
            <div className="w-full max-w-lg">
              <Card padding="lg">
                <FormPreview title={title} description={description} fields={fields} />
              </Card>
            </div>
          </main>
        )}
      </div>
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
