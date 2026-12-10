import { useEffect, type ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { useLogin } from '../../hooks/auth/useLogin';
import { useRegister } from '../../hooks/auth/useRegister';
import { removeToken } from '../../services/token.service';
import { useCurrentUser } from '../../hooks/auth/useCurrentUser';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data, isLoading, error } = useCurrentUser();

  const user = data ?? null;
  const isAuthenticated = user !== null;

  const { mutateAsync: loginMutation } = useLogin();
  const { mutateAsync: registerMutation } = useRegister();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isAxiosError(error) && error.response?.status === 401) {
      removeToken();
      queryClient.removeQueries({ queryKey: ['currentUser'] });
    }
  }, [queryClient, error]);

  const login = async (email: string, password: string) => {
    const response = await loginMutation({ email, password });
    queryClient.setQueryData(['currentUser'], response.user);
  };

  const register = async (
    username: string,
    email: string,
    password: string
  ) => {
    const response = await registerMutation({ username, email, password });
    queryClient.setQueryData(['currentUser'], response.user);
  };

  const logout = () => {
    removeToken();
    queryClient.removeQueries({ queryKey: ['currentUser'] });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
        isLoading: isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
