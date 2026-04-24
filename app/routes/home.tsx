import { useState } from 'react';
import { Link, useLoaderData } from 'react-router';

import { db } from '~/config/db.server';
import { FormAssessmentDialog } from '~/modules/home/form-assessment-dialog';
import { FormCardUser } from '~/modules/home/form-card-user';
import { NoFormsUser } from '~/modules/home/no-forms-user';
import { AppLayout } from '~/ui/app-layout';
import { Button } from '~/ui/button';

import type { Route } from './+types/home';
import type { Form } from '@prisma/client';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Form Builder' }, { name: 'description', content: 'Browse and fill available forms' }];
}

export async function loader(_: Route.LoaderArgs) {
  const forms = await db.form.findMany({ orderBy: { createdAt: 'desc' } });

  return { forms };
}

export default function HomePage() {
  const { forms } = useLoaderData<typeof loader>();
  const [activeForm, setActiveForm] = useState<Form | null>(null);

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
      <h1 className="text-center text-3xl font-bold text-gray-900">Available Forms</h1>
      <p className="text-center mt-2 mb-10 text-gray-500">Browse and fill out any of the forms below</p>

      {forms.length === 0 ? (
        <NoFormsUser />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <FormCardUser key={form.id} {...form} onFill={() => setActiveForm(form)} />
          ))}
        </div>
      )}

      <FormAssessmentDialog form={activeForm} onClose={() => setActiveForm(null)} />
    </AppLayout>
  );
}
