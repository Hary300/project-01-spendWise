import { isAxiosError } from 'axios';

export const getDashboardActionErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (isAxiosError<{ message?: string }>(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return 'Request timed out. Please check your connection and try again.';
    }

    if (error.code === 'ERR_NETWORK') {
      return 'Unable to connect. Please check your internet connection and try again.';
    }

    const message = error.response?.data?.message;
    if (typeof message === 'string' && message.trim() !== '') {
      return message;
    }
  }

  return fallback;
};
