import { useEffect, type ReactNode } from 'react';
import { useLogin } from '../../hooks/auth/useLogin';
import { useRegister } from '../../hooks/auth/useRegister';
import { getTokenExpiration, removeToken } from '../../services/token.service';
import { useCurrentUser } from '../../hooks/auth/useCurrentUser';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { AuthContext } from './AuthContext';

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data, isLoading, error, isError, refetch } = useCurrentUser();

  const user = data ?? null;
  const isAuthenticated = user !== null;

  const isAuthRequestError =
    isError && !(isAxiosError(error) && error.response?.status === 401);

  const { mutateAsync: loginMutation, isPending: isLoginPending } = useLogin();
  const { mutateAsync: registerMutation, isPending: isRegisterPending } =
    useRegister();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isAxiosError(error) && error.response?.status === 401) {
      removeToken();
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'currentUser',
      });
      queryClient.setQueryData(['currentUser'], null);
    }
  }, [queryClient, error]);

  const tokenExpiration = getTokenExpiration();
  useEffect(() => {
    if (!tokenExpiration) return;
    const remainingTime = tokenExpiration - Date.now();
    if (remainingTime <= 0) {
      removeToken();
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'currentUser',
      });
      queryClient.setQueryData(['currentUser'], null);
      return;
    }

    const timer = setTimeout(() => {
      removeToken();
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'currentUser',
      });
      queryClient.setQueryData(['currentUser'], null);
    }, remainingTime);

    return () => {
      clearTimeout(timer);
    };
  }, [tokenExpiration, queryClient]);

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
    queryClient.removeQueries({
      predicate: (query) => query.queryKey[0] !== 'currentUser',
    });
    queryClient.setQueryData(['currentUser'], null);
  };

  const retryAuth = async () => {
    await refetch();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
        isLoading,
        isLoginPending,
        isRegisterPending,
        isAuthRequestError,
        retryAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
