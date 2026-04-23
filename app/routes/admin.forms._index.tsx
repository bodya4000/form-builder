import { Link, redirect, useLoaderData } from 'react-router';

import { requireAuth } from '~/modules/auth/auth.middleware';
import { getAllForms, handleDelete } from '~/modules/form-builder/builder.server';
import { FormCardAdmin } from '~/modules/home/form-card-admin';
import { NoFormAdmin } from '~/modules/home/no-form-admin';
import { AppLayout } from '~/ui/app-layout';
import { Button } from '~/ui/button';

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
      <header className="mb-8 flex items-center justify-between">
        <hgroup>
          <h1 className="text-2xl font-bold text-gray-900">My Forms</h1>
          <p className="mt-1 text-sm text-gray-500">
            {forms.length} form{forms.length !== 1 ? 's' : ''}
          </p>
        </hgroup>

        <Link to="/admin/forms/new">
          <Button variant="primary">+ New form</Button>
        </Link>
      </header>

      {forms.length === 0 ? (
        <NoFormAdmin />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <FormCardAdmin key={form.id} {...form} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}
