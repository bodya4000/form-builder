import { data } from 'react-router';

import { requireAuth } from '~/modules/auth/auth.middleware';
import { generateFormFromMessage } from '~/modules/form-builder/services/builder-ai.service';

import type { Route } from './+types/api.ai.form';

export async function action({ request }: Route.ActionArgs) {
  await requireAuth(request);

  try {
    const { message } = await request.json();
    const result = await generateFormFromMessage(message);

    return data(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI request failed';

    return data({ serverError: message }, { status: 500 });
  }
}
