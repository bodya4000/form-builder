import { data, redirect } from 'react-router';

import { requireAuth } from '~/modules/auth/auth.middleware';
import { getFormById, handleUpdate } from '~/modules/form-builder/builder.server';
import type { FormField } from '~/modules/form-builder/builder.types';
import { FormBuilderPage } from '~/modules/form-builder/components/form-builder-page';

import type { Route } from './+types/admin.forms.$id';

export function meta({ data: loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData?.form?.title ?? 'Edit Form'} — Form Builder` }];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  await requireAuth(request);
  const form = await getFormById(params.id);

  if (!form) throw data(null, { status: 404 });

  return { form };
}

export async function action({ request, params }: Route.ActionArgs) {
  await requireAuth(request);
  const result = await handleUpdate(request, params.id);

  if (result.form) {
    return redirect(`/admin/forms`);
  }

  return { errors: result.errors, serverError: result.serverError };
}

export default function EditFormPage({ loaderData }: Route.ComponentProps) {
  const { form } = loaderData;

  return (
    <FormBuilderPage
      formId={form.id}
      initialTitle={form.title}
      initialDescription={form.description ?? ''}
      initialFields={form.fields as unknown as FormField[]}
    />
  );
}
