'use client';

import { useEffect, useRef, useState } from 'react';
import { useFetcher } from 'react-router';

import type { FormField } from '~/modules/form-builder/builder.types';
import { Toaster, useToast } from '~/ui/toast';

import { BuilderHeader } from './builder-header';
import { BuilderMain } from './builder-main';
import { BuilderSidebar } from './builder-sidebar';

interface FormBuilderPageProps {
  formId?: string;
  initialTitle?: string;
  initialDescription?: string;
  initialFields?: FormField[];
}

interface AiMetaData {
  title?: string;
  description?: string;
  serverError?: string;
}

interface AiFormData {
  title?: string;
  description?: string;
  fields?: FormField[];
  serverError?: string;
}

type Tab = 'build' | 'preview';

export function FormBuilderPage({ formId, initialTitle = '', initialDescription = '', initialFields = [] }: FormBuilderPageProps) {
  const { toasts, addToast, dismiss } = useToast();

  const saveFetcher = useFetcher();
  const metaFetcher = useFetcher<AiMetaData>();
  const formFetcher = useFetcher<AiFormData>();
  const promptRef = useRef<HTMLTextAreaElement>(null);

  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [fields, setFields] = useState<FormField[]>(initialFields);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('build');
  const [pendingMeta, setPendingMeta] = useState<{ title: string; description: string } | null>(null);
  const [pendingFields, setPendingFields] = useState<FormField[] | null>(null);

  const selectedField = fields.find((f) => f.id === selectedId) ?? null;
  const isSubmitting = saveFetcher.state !== 'idle';
  const isAiMetaLoading = metaFetcher.state !== 'idle';
  const isAiFormLoading = formFetcher.state !== 'idle';

  const saveError = (saveFetcher.data as { serverError?: string } | undefined)?.serverError;

  useEffect(() => {
    if (saveError) addToast(saveError);
  }, [saveError]);

  useEffect(() => {
    if (metaFetcher.state !== 'idle' || !metaFetcher.data) return;

    const d = metaFetcher.data;

    if (d.serverError) {
      addToast(d.serverError);
    } else if (d.title || d.description) {
      setPendingMeta({ title: d.title ?? title, description: d.description ?? description });
    }
  }, [metaFetcher.state]);

  useEffect(() => {
    if (formFetcher.state !== 'idle' || !formFetcher.data) return;

    const d = formFetcher.data;

    if (d.serverError) {
      addToast(d.serverError);
    } else if (d.fields) {
      if (d.title) setTitle(d.title);

      if (d.description) setDescription(d.description);

      setPendingFields(d.fields);
    }
  }, [formFetcher.state]);

  function handleSave() {
    saveFetcher.submit({ title, description, fields } as never, {
      method: formId ? 'PUT' : 'POST',
      encType: 'application/json',
      action: formId ? `/admin/forms/${formId}` : '/admin/forms/new',
    });
  }

  function handleAiMeta() {
    metaFetcher.submit({ title, description }, { method: 'POST', encType: 'application/json', action: '/api/ai/meta' });
  }

  function handleAiForm() {
    const msg = promptRef.current?.value.trim();

    if (!msg) return;

    formFetcher.submit({ message: msg }, { method: 'POST', encType: 'application/json', action: '/api/ai/form' });

    if (promptRef.current) promptRef.current.value = '';
  }

  function confirmMeta() {
    if (!pendingMeta) return;

    setTitle(pendingMeta.title);
    setDescription(pendingMeta.description);
    setPendingMeta(null);
  }

  function confirmFields() {
    if (!pendingFields) return;

    setFields(pendingFields);
    setPendingFields(null);
    setSelectedId(null);
  }

  return (
    <div className="flex h-screen flex-col bg-linear-to-br from-white to-brand-50">
      <BuilderHeader tab={tab} onTabChange={setTab} isSubmitting={isSubmitting} onSave={handleSave} />

      <div className="flex flex-1 overflow-hidden">
        {tab === 'build' && (
          <BuilderSidebar
            title={title}
            description={description}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onAiMeta={handleAiMeta}
            onAiForm={handleAiForm}
            isAiMetaLoading={isAiMetaLoading}
            isAiFormLoading={isAiFormLoading}
            pendingMeta={pendingMeta}
            onConfirmMeta={confirmMeta}
            onCancelMeta={() => setPendingMeta(null)}
            fields={fields}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onFieldsChange={setFields}
            promptRef={promptRef}
          />
        )}

        <BuilderMain
          tab={tab}
          isAiFormLoading={isAiFormLoading}
          pendingFields={pendingFields}
          currentFields={fields}
          selectedField={selectedField}
          onConfirmFields={confirmFields}
          onCancelFields={() => setPendingFields(null)}
          onFieldChange={(updated) => setFields((prev) => prev.map((f) => (f.id === updated.id ? updated : f)))}
          title={title}
          description={description}
        />
      </div>

      <Toaster toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
