import type { FormField } from '~/modules/form-builder/builder.types';
import { Card } from '~/ui/card';
import { PencilIcon } from '~/ui/icons';

import { AiFormLoader } from './ai-form-loader';
import { AiPendingFields } from './ai-pending-fields';
import { FieldSidebar } from './field-sidebar';
import { FormPreview } from './form-preview';

interface BuilderMainProps {
  tab: 'build' | 'preview';
  isAiFormLoading: boolean;
  pendingFields: FormField[] | null;
  currentFields: FormField[];
  selectedField: FormField | null;
  onConfirmFields: () => void;
  onCancelFields: () => void;
  onFieldChange: (updated: FormField) => void;
  title: string;
  description: string;
}

export function BuilderMain({
  tab,
  isAiFormLoading,
  pendingFields,
  currentFields,
  selectedField,
  onConfirmFields,
  onCancelFields,
  onFieldChange,
  title,
  description,
}: BuilderMainProps) {
  if (tab === 'preview') {
    return (
      <main className="flex flex-1 justify-center overflow-y-auto p-8">
        <div className="w-full max-w-lg">
          <Card padding="lg">
            <FormPreview title={title} description={description} fields={currentFields} />
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-1 items-start justify-center overflow-y-auto p-8">
      {isAiFormLoading ? (
        <AiFormLoader />
      ) : pendingFields ? (
        <Card className="w-full max-w-sm">
          <AiPendingFields current={currentFields} proposed={pendingFields} onConfirm={onConfirmFields} onCancel={onCancelFields} />
        </Card>
      ) : selectedField ? (
        <Card className="w-full max-w-sm">
          <FieldSidebar field={selectedField} onChange={onFieldChange} />
        </Card>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
            <PencilIcon />
          </div>
          <p className="text-sm font-medium text-gray-500">Select a field to edit its settings</p>
        </div>
      )}
    </main>
  );
}
