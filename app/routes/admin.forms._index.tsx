import { Link, redirect, useLoaderData } from 'react-router';

import { requireAuth } from '~/lib/middleware/auth.middleware';
import { getAllForms, handleDelete } from '~/modules/form-builder/builder.server';
import { AppLayout } from '~/ui/app-layout';
import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { ClipboardIcon, FileNewIcon } from '~/ui/icons';

import type { Route } from './+types/admin.forms._index';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'My Forms — Form Builder' }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const claims = await requireAuth(request);
  const forms = await getAllForms(claims.userId);

  return { forms };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get('intent');
  const id = formData.get('id') as string;

  if (intent === 'delete' && id) {
    await handleDelete(id);

    return redirect(`/admin/forms`);
  }

  return null;
}

export default function AdminFormsPage() {
  const { forms } = useLoaderData<typeof loader>();

  return (
    <AppLayout
      headerRight={
        <form method="post" action="/logout">
          <Button type="submit" variant="outline" className="text-xs">
            Sign out
          </Button>
        </form>
      }
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Forms</h1>
          <p className="mt-1 text-sm text-gray-500">
            {forms.length} form{forms.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/admin/forms/new">
          <Button variant="primary">+ New form</Button>
        </Link>
      </div>

      {forms.length === 0 ? (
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
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <Card key={form.id} className="group flex flex-col gap-4 transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-gray-900">{form.title}</h2>
                  {form.description && <p className="mt-0.5 line-clamp-2 text-sm text-gray-500">{form.description}</p>}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <ClipboardIcon className="h-3.5 w-3.5" />
                {(form.fields as unknown[]).length} field{(form.fields as unknown[]).length !== 1 ? 's' : ''}
              </div>
              <div className="flex gap-2 border-t border-gray-100 pt-3">
                <Link to={`/admin/forms/${form.id}`} className="flex-1">
                  <Button variant="outline" className="w-full text-xs">
                    Edit
                  </Button>
                </Link>
                <form method="post" className="flex-1">
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="id" value={form.id} />
                  <Button
                    type="submit"
                    variant="outline"
                    className="w-full border-red-200 text-xs text-red-500 hover:bg-red-50 hover:border-red-400"
                    onClick={(e) => {
                      if (!confirm('Delete this form?')) e.preventDefault();
                    }}
                  >
                    Delete
                  </Button>
                </form>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
