import api from '../api/axiosInstance';
import {
  type AuthCurrentUser,
  type AuthCurrentUserResponse,
  type AuthResponse,
  type AuthUserLogin,
  type AuthUserRegister,
  type EditCurrencyResponse,
  type EditUsernameResponse,
} from '../types/auth';
import { setToken } from './token.service';

export interface LoginBody {
  email: string;
  password: string;
}

export const login = async ({
  email,
  password,
}: LoginBody): Promise<AuthResponse<AuthUserLogin>> => {
  const response = await api.post<AuthResponse<AuthUserLogin>>('/auth/login', {
    email,
    password,
  });

  setToken(response.data.token);
  return response.data;
};

interface RegisterBody extends LoginBody {
  username: string;
}

export const register = async ({
  username,
  email,
  password,
}: RegisterBody): Promise<AuthResponse<AuthUserRegister>> => {
  const response = await api.post<AuthResponse<AuthUserRegister>>(
    '/auth/register',
    {
      username,
      email,
      password,
    }
  );

  setToken(response.data.token);
  return response.data;
};

export const getCurrentUser = async (): Promise<AuthCurrentUser> => {
  const response = await api.get<AuthCurrentUserResponse>('/auth/me');
  return response.data.user;
};

export interface EditCurrencyBody {
  currency: string;
}

export const editCurrency = async (
  body: EditCurrencyBody
): Promise<EditCurrencyResponse> => {
  const response = await api.patch<EditCurrencyResponse>(
    '/auth/currency',
    body
  );
  return response.data;
};

export interface EditUsernameBody {
  username: string;
}

export const editUsername = async (
  body: EditUsernameBody
): Promise<EditUsernameResponse> => {
  const response = await api.patch<EditUsernameResponse>(
    '/auth/username',
    body
  );
  return response.data;
};
