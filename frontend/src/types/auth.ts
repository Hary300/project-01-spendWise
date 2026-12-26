export interface AuthUserLogin {
  id: number;
  username: string;
  email: string;
  currency: string;
}

export type AuthUserRegister = AuthUserLogin;
export type AuthCurrentUser = AuthUserLogin;

export interface AuthResponse<T> {
  message: string;
  token: string;
  user: T;
}

export type AuthCurrentUserResponse<T> = Omit<AuthResponse<T>, 'token'>;
