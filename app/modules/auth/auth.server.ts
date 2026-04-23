import { buildAuthCookie } from '~/modules/auth/auth.middleware';
import { AuthSchema } from '~/modules/auth/auth.schema';
import * as authService from '~/modules/auth/services/auth.service';

export interface AuthResult {
  token?: string;
  cookie?: string;
  errors?: Record<string, string>;
  serverError?: string;
}

export async function handleSignUp(formData: FormData): Promise<AuthResult> {
  const raw = { email: formData.get('email'), password: formData.get('password') };
  const parsed = AuthSchema.safeParse(raw);

  if (!parsed.success) {
    const errors: Record<string, string> = {};

    for (const [field, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
      errors[field] = messages[0];
    }

    return { errors };
  }

  try {
    const token = await authService.signUp(parsed.data.email, parsed.data.password);

    return { token, cookie: buildAuthCookie(token) };
  } catch (err) {
    if (err instanceof authService.AuthError) return { serverError: err.message };

    throw err;
  }
}

export async function handleLogin(formData: FormData): Promise<AuthResult> {
  const raw = { email: formData.get('email'), password: formData.get('password') };
  const parsed = AuthSchema.safeParse(raw);

  if (!parsed.success) {
    const errors: Record<string, string> = {};

    for (const [field, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
      errors[field] = messages[0];
    }

    return { errors };
  }

  try {
    const token = await authService.login(parsed.data.email, parsed.data.password);

    return { token, cookie: buildAuthCookie(token) };
  } catch (err) {
    if (err instanceof authService.AuthError) return { serverError: err.message };

    throw err;
  }
}
