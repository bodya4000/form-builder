import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { cn } from '~/lib/utils';
import type { FormField } from '~/modules/form-builder/builder.types';
import { CrossIcon, DragIcon } from '~/ui/icons';

interface FieldCardProps {
  field: FormField;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

const fieldTypeLabel: Record<FormField['type'], string> = {
  text: 'Text',
  number: 'Number',
  textarea: 'Textarea',
};

const fieldTypeIcon: Record<FormField['type'], string> = {
  text: 'T',
  number: '#',
  textarea: '¶',
};

export function FieldCard({ field, isSelected, onSelect, onRemove }: FieldCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-all duration-150',
        isSelected ? 'border-brand-500 shadow-md shadow-brand-100 ring-2 ring-brand-200' : 'border-gray-200 hover:border-brand-300',
        isDragging && 'opacity-50 shadow-xl',
      )}
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none text-gray-300 hover:text-gray-500 active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <DragIcon />
      </button>

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 font-mono text-sm font-bold text-brand-700">
        {fieldTypeIcon[field.type]}
      </div>

      <button className="min-w-0 flex-1 text-left" onClick={() => onSelect(field.id)}>
        <p className="truncate text-sm font-medium text-gray-800">{field.label || 'Untitled field'}</p>
        <p className="text-xs text-gray-400">
          {fieldTypeLabel[field.type]}
          {field.required ? ' · Required' : ''}
        </p>
      </button>

      <button
        onClick={() => onRemove(field.id)}
        className="shrink-0 rounded-lg p-1 text-gray-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
        aria-label="Remove field"
      >
        <CrossIcon />
      </button>
    </div>
  );
}
