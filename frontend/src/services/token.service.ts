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
  if (token) {
    const decoded = jwtDecode<{ exp: number }>(token);
    const expirationTime = decoded.exp * 1000;
    return expirationTime;
  }

  return null;
};
