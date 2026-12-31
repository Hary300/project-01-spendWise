export interface AuthUserLogin {
  id: number;
  username: string;
  email: string;
  currency: string;
}

export type AuthUserRegister = AuthUserLogin;
export type AuthCurrentUser = AuthUserLogin;
export type EditCurrency = AuthUserLogin;

export interface AuthResponse<T> {
  message: string;
  token: string;
  user: T;
}

export type AuthCurrentUserResponse = Omit<
  AuthResponse<AuthCurrentUser>,
  'token'
>;

export type EditCurrencyResponse = AuthCurrentUserResponse;

export type EditUsernameResponse = AuthCurrentUserResponse;
