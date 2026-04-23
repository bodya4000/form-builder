import { Link } from 'react-router';

import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { FileNewIcon } from '~/ui/icons';

export function NoFormAdmin() {
  return (
    <Card className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
        <FileNewIcon className="h-7 w-7 text-brand-500" />
      </div>
      <p className="text-base font-medium text-gray-700">No forms yet</p>
      <p className="mt-1 text-sm text-gray-400">Create your first form to get started</p>
      <div className="mt-6">
        <Link to="/admin/forms/new">
          <Button variant="primary">+ New form</Button>
        </Link>
      </div>
    </Card>
  );
}
