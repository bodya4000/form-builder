import { redirect } from 'react-router';

import { handleLogin } from '~/modules/auth/auth.server';
import { LoginForm } from '~/modules/auth/components/login-form';
import { AuthLayout } from '~/ui/auth-layout';

import type { Route } from './+types/login';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Sign in — Form Builder' }];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = await handleLogin(formData);

  if (result.cookie) {
    throw redirect('/admin/forms', { headers: { 'Set-Cookie': result.cookie } });
  }

  return { errors: result.errors, serverError: result.serverError };
}

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage your forms">
      <LoginForm />
    </AuthLayout>
  );
}
