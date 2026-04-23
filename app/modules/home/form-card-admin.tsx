import { Link } from 'react-router';

import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { ClipboardIcon } from '~/ui/icons';

import type { Form } from '@prisma/client';

export function FormCardAdmin({ id, title, description, fields }: Form) {
  return (
    <Card key={id} className="group flex flex-col gap-4 transition-shadow hover:shadow-md">
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-gray-900">{title}</h2>
        {description && <p className="mt-0.5 line-clamp-2 text-sm text-gray-500">{description}</p>}
      </div>

      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <ClipboardIcon className="h-3.5 w-3.5" />
        {(fields as unknown[]).length} field{(fields as unknown[]).length !== 1 ? 's' : ''}
      </div>

      <div className="flex gap-2 border-t border-gray-100 pt-3">
        <Link to={`/admin/forms/${id}`} className="flex-1">
          <Button variant="outline" className="w-full text-xs">
            Edit
          </Button>
        </Link>

        <form method="post" className="flex-1">
          <input type="hidden" name="intent" value="delete" />
          <input type="hidden" name="id" value={id} />
          <Button type="submit" variant="outline" className="w-full border-red-200 text-xs text-red-500 hover:bg-red-50 hover:border-red-400">
            Delete
          </Button>
        </form>
      </div>
    </Card>
  );
}
