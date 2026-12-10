import { useState, type ReactNode } from 'react';
import { AuthContext, type AuthUser } from './AuthContext';
import { useLogin } from '../../hooks/auth/useLogin';
import { useRegister } from '../../hooks/auth/useRegister';
import { removeToken } from '../../services/token.service';

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const isAuthenticated = user !== null;

  const { mutateAsync: loginMutation } = useLogin();
  const { mutateAsync: registerMutation } = useRegister();

  const login = async (email: string, password: string) => {
    const response = await loginMutation({ email, password });
    setUser(response.user);
  };

  const register = async (
    username: string,
    email: string,
    password: string
  ) => {
    const response = await registerMutation({ username, email, password });
    setUser(response.user);
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
