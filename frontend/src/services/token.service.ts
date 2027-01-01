import { jwtDecode } from 'jwt-decode';
export const setToken = (token: string) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const removeToken = () => localStorage.removeItem('token');

export const getTokenExpiration = () => {
  const token = getToken();

  if (!token) return null;
  try {
    const decoded = jwtDecode<{ exp: number }>(token);

    if (!Number.isFinite(decoded.exp)) {
      removeToken();
      return null;
    }

    const expirationTime = decoded.exp * 1000;
    return expirationTime;
  } catch {
    console.error('Failed to read token expiration.');
    removeToken();
    return null;
  }
};
