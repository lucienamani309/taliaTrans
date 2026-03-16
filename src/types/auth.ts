export enum ROLE {
  ADMIN = 'admin',
  OPERATOR = 'operator'
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: ROLE;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

