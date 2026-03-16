import type { AuthResponse, AuthUser } from '../types/auth';
import { ROLE } from '../types/auth';

interface LoginPayload {
  email: string;
  password: string;
}

interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  role: ROLE;
  exp: number;
}

const ONE_DAY_SECONDS = 60 * 60 * 24;

function generateMockJwt(user: AuthUser): string {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const payload: JwtPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + ONE_DAY_SECONDS
  };

  const encode = (obj: unknown) => btoa(JSON.stringify(obj));

  const unsignedToken = `${encode(header)}.${encode(payload)}`;
  const signature = btoa('mock-signature'); // replace with real HMAC in production

  return `${unsignedToken}.${signature}`;
}

export function parseJwt(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) return null;
    const json = atob(payload);
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

export function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  const payload = parseJwt(token);
  if (!payload) return false;
  const now = Math.floor(Date.now() / 1000);
  return payload.exp > now;
}

export async function loginRequest({ email, password }: LoginPayload): Promise<AuthResponse> {
  // Simulated API delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  const normalizedEmail = email.toLowerCase().trim();

  const users: Record<string, AuthUser> = {
    'admin@taliatrans.com': {
      id: '1',
      name: 'Admin TALIA',
      email: 'admin@taliatrans.com',
      role: ROLE.ADMIN
    },
    'operator@taliatrans.com': {
      id: '2',
      name: 'Operator TALIA',
      email: 'operator@taliatrans.com',
      role: ROLE.OPERATOR
    }
  };

  const user = users[normalizedEmail];

  if (!user || password !== 'password123') {
    throw new Error('Invalid email or password');
  }

  const token = generateMockJwt(user);

  return {
    token,
    user
  };
}

