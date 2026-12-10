export interface AuthUserLogin {
  id: number;
  email: string;
}

export interface AuthUserRegister extends AuthUserLogin {
  username: string;
}

export interface AuthResponse<T> {
  message: string;
  token: string;
  user: T;
}
