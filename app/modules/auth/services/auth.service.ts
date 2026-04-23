import * as userRepo from '~/modules/auth/repositories/user.repository';
import * as jwtService from '~/modules/auth/services/jwt.service';
import * as userService from '~/modules/auth/services/user.service';

export class AuthError extends Error {
  constructor(
    message: string,
    public readonly status: number = 400,
  ) {
    super(message);
    this.name = 'AuthError';
  }
}

export async function signUp(email: string, password: string): Promise<string> {
  const exists = await userRepo.existsByEmail(email);

  if (exists) throw new AuthError('Email already in use', 409);

  const user = await userService.createUser({ email, password });

  return jwtService.create({ userId: user.id, role: user.role });
}

export async function login(email: string, password: string): Promise<string> {
  const user = await userService.authenticate(email, password);

  if (!user) throw new AuthError('Invalid credentials', 401);

  return jwtService.create({ userId: user.id, role: user.role });
}
