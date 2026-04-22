export type FieldType = 'text' | 'number' | 'textarea';

export interface BaseField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
}

export interface TextField extends BaseField {
  type: 'text';
  minLength?: number;
  maxLength?: number;
}

export interface NumberField extends BaseField {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
}

export interface TextareaField extends BaseField {
  type: 'textarea';
  minLength?: number;
  maxLength?: number;
  rows?: number;
}

export type FormField = TextField | NumberField | TextareaField;

export interface FormData {
  id?: string;
  title: string;
  description?: string;
  fields: FormField[];
}
