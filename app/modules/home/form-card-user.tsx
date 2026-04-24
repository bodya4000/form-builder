import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { FormIcon } from '~/ui/icons';

import type { Form } from '@prisma/client';

interface FormCardUserProps extends Form {
  onFill: () => void;
}

export function FormCardUser({ id, title, description, fields, onFill }: FormCardUserProps) {
  return (
    <Card key={id} className="flex flex-col gap-3 transition-shadow hover:shadow-md">
      <div>
        <h2 className="text-base font-semibold text-gray-900">{title}</h2>
        {description && <p className="mt-0.5 line-clamp-2 text-sm text-gray-500">{description}</p>}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <FormIcon className="h-3.5 w-3.5" />
        {(fields as unknown[]).length} field{(fields as unknown[]).length !== 1 ? 's' : ''}
      </div>
      <div className="mt-auto pt-2">
        <Button variant="primary" className="w-full text-xs" onClick={onFill}>
          Fill form
        </Button>
      </div>
    </Card>
  );
}
