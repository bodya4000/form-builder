import { redirect } from 'react-router';

import { clearAuthCookie } from '~/lib/middleware/auth.middleware';

import type { Route } from './+types/logout';

export async function action(_: Route.ActionArgs) {
  throw redirect('/login', { headers: { 'Set-Cookie': clearAuthCookie() } });
}

export async function loader(_: Route.LoaderArgs) {
  throw redirect('/login', { headers: { 'Set-Cookie': clearAuthCookie() } });
}
