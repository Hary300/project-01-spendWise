import { createContext } from 'react';
import type { AuthUserLogin, AuthUserRegister } from '../../types/auth';

export type AuthUser = AuthUserLogin | AuthUserRegister;

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
