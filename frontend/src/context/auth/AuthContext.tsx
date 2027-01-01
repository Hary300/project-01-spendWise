import { createContext } from 'react';
import type { AuthUserLogin, AuthUserRegister } from '../../types/auth';

export type AuthUser = AuthUserLogin | AuthUserRegister;

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthRequestError: boolean;
  retryAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
  isLoginPending: boolean;
  isRegisterPending: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);
