import jwt from 'jsonwebtoken';

export interface JwtClaims {
  userId: string;
  role: string;
}

function getSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) throw new Error('JWT_SECRET is not set');

  return secret;
}

function getAlgorithm(): jwt.Algorithm {
  return (process.env.JWT_ALGORITHM as jwt.Algorithm) ?? 'HS256';
}

export function create(claims: JwtClaims): string {
  return jwt.sign(claims, getSecret(), {
    algorithm: getAlgorithm(),
    expiresIn: '24h',
  });
}

export function verify(token: string): JwtClaims {
  const decoded = jwt.verify(token, getSecret(), { algorithms: [getAlgorithm()] });

  if (typeof decoded === 'string') throw new Error('Invalid token');

  return decoded as JwtClaims;
}
