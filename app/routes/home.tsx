import { useLoaderData, Link } from 'react-router';

import { db } from '~/db.server';
import { AppLayout } from '~/ui/app-layout';
import { Button } from '~/ui/button';
import { Card } from '~/ui/card';
import { ClipboardIcon, FormIcon } from '~/ui/icons';

import type { Route } from './+types/home';

export function meta(_: Route.MetaArgs) {
  return [
    { title: 'Form Builder' },
    { name: 'description', content: 'Browse and fill available forms' },
  ];
}

export async function loader(_: Route.LoaderArgs) {
  const forms = await db.form.findMany({ orderBy: { createdAt: 'desc' } });

  return { forms };
}

export default function HomePage() {
  const { forms } = useLoaderData<typeof loader>();

  return (
    <AppLayout
      mainClassName="py-12"
      headerRight={
        <Link to="/login">
          <Button variant="outline" className="text-xs">
            Admin
          </Button>
        </Link>
      }
    >
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Available Forms</h1>
        <p className="mt-2 text-gray-500">Browse and fill out any of the forms below</p>
      </div>

      {forms.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
            <ClipboardIcon className="h-7 w-7 text-brand-400" strokeWidth={1.5} />
          </div>
          <p className="text-base font-medium text-gray-600">No forms available yet</p>
          <p className="mt-1 text-sm text-gray-400">Check back soon or sign in as admin to create forms</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <Card key={form.id} className="flex flex-col gap-3 transition-shadow hover:shadow-md">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{form.title}</h2>
                {form.description && (
                  <p className="mt-0.5 line-clamp-2 text-sm text-gray-500">{form.description}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <FormIcon className="h-3.5 w-3.5" />
                {(form.fields as unknown[]).length} field{(form.fields as unknown[]).length !== 1 ? 's' : ''}
              </div>
              <div className="mt-auto pt-2">
                <Button variant="primary" className="w-full text-xs" disabled>
                  Fill form
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
