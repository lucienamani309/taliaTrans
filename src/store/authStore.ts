import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AuthUser } from '../types/auth';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (payload: { user: AuthUser; token: string }) => void;
  logout: () => void;
  setLoading: (value: boolean) => void;
  setError: (message: string | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      login: ({ user, token }) =>
        set({
          user,
          token,
          error: null
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          isLoading: false,
          error: null
        }),
      setLoading: (value: boolean) =>
        set({
          isLoading: value
        }),
      setError: (message: string | null) =>
        set({
          error: message
        })
    }),
    {
      name: 'talia-trans-auth',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

