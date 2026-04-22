import { redirect } from 'react-router';

import { requireAuth } from '~/lib/middleware/auth.middleware';
import { handleCreate } from '~/modules/form-builder/builder.server';
import { FormBuilderPage } from '~/modules/form-builder/components/form-builder-page';

import type { Route } from './+types/admin.forms.new';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'New Form — Form Builder' }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireAuth(request);

  return {};
}

export async function action({ request }: Route.ActionArgs) {
  const claims = await requireAuth(request);
  const result = await handleCreate(request, claims.userId);

  if (result.form) {
    return redirect(`/admin/forms/${result.form.id}`);
  }

  return { errors: result.errors, serverError: result.serverError };
}

export default function NewFormPage() {
  return <FormBuilderPage />;
}
