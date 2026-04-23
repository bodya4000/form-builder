import { Form, Link, useActionData, useNavigation } from 'react-router';

import { Button } from '~/ui/button';
import { Input } from '~/ui/input';

interface ActionData {
  errors?: Record<string, string>;
  serverError?: string;
}

export function RegisterForm() {
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();
  const submitting = navigation.state === 'submitting';

  return (
    <Form method="post" className="flex flex-col gap-5">
      <Input name="email" type="email" label="Email" placeholder="you@example.com" required autoComplete="email" error={actionData?.errors?.email} />
      <Input
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        required
        autoComplete="new-password"
        hint="Minimum 8 characters"
        error={actionData?.errors?.password}
      />
      {actionData?.serverError && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{actionData.serverError}</p>}
      <Button type="submit" variant="primary" loading={submitting} className="mt-1 w-full">
        Create account
      </Button>
      <Link to="/" className="w-full">
        <Button type="button" variant="outline" className="w-full">
          Back to home
        </Button>
      </Link>
      <p className="text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700 hover:underline">
          Sign in
        </Link>
      </p>
    </Form>
  );
}
