'use client';

import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

import type { FieldType, FormField } from '~/modules/form-builder/builder.types';
import { Button } from '~/ui/button';

import { FieldCard } from './field-card';

import type { DragEndEvent } from '@dnd-kit/core';

interface BuilderCanvasProps {
  fields: FormField[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onFieldsChange: (fields: FormField[]) => void;
}

const newFieldDefaults = {
  text: { type: 'text' as const, label: 'Text field', required: false },
  number: { type: 'number' as const, label: 'Number field', required: false },
  textarea: { type: 'textarea' as const, label: 'Textarea field', required: false, rows: 4 },
} satisfies Record<FieldType, Omit<FormField, 'id'>>;

export function BuilderCanvas({ fields, selectedId, onSelect, onFieldsChange }: BuilderCanvasProps) {
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);

    onFieldsChange(arrayMove(fields, oldIndex, newIndex));
  }

  function addField(type: FieldType) {
    const id = crypto.randomUUID();
    const newField = { ...newFieldDefaults[type], id } as FormField;

    onFieldsChange([...fields, newField]);
    onSelect(id);
  }

  function removeField(id: string) {
    onFieldsChange(fields.filter((f) => f.id !== id));
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {(['text', 'number', 'textarea'] as FieldType[]).map((type) => (
          <Button key={type} variant="outline" onClick={() => addField(type)} className="text-xs capitalize">
            + {type}
          </Button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {fields.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 text-center">
            <p className="text-sm font-medium text-gray-400">No fields yet</p>
            <p className="mt-1 text-xs text-gray-300">Click a button above to add your first field</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
              <div className="flex flex-col gap-2">
                {fields.map((field) => (
                  <FieldCard key={field.id} field={field} isSelected={selectedId === field.id} onSelect={onSelect} onRemove={removeField} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}
