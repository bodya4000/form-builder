import { redirect } from 'react-router';

import { clearAuthCookie } from '~/modules/auth/auth.middleware';

import type { Route } from './+types/logout';

export async function action(_: Route.ActionArgs) {
  throw redirect('/', { headers: { 'Set-Cookie': clearAuthCookie() } });
}

export async function loader(_: Route.LoaderArgs) {
  throw redirect('/', { headers: { 'Set-Cookie': clearAuthCookie() } });
}
