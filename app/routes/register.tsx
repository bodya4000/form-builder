import { redirect } from 'react-router';

import { handleSignUp } from '~/modules/auth/auth.server';
import { RegisterForm } from '~/modules/auth/components/register-form';
import { AuthLayout } from '~/ui/auth-layout';

import type { Route } from './+types/register';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Create account — Form Builder' }];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = await handleSignUp(formData);

  if (result.cookie) {
    throw redirect('/admin/forms', { headers: { 'Set-Cookie': result.cookie } });
  }

  return { errors: result.errors, serverError: result.serverError };
}

export default function RegisterPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Start building beautiful forms today">
      <RegisterForm />
    </AuthLayout>
  );
}
