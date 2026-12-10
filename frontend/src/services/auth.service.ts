import api from '../api/axiosInstance';
import {
  type AuthCurrentUser,
  type AuthCurrentUserResponse,
  type AuthResponse,
  type AuthUserLogin,
  type AuthUserRegister,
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
  const response =
    await api.get<AuthCurrentUserResponse<AuthCurrentUser>>('/auth/me');
  return response.data.user;
};
