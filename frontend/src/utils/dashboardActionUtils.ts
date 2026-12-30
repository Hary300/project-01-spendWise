import { isAxiosError } from 'axios';

export const getDashboardActionErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (isAxiosError<{ message?: string }>(error)) {
    const message = error.response?.data?.message;
    if (typeof message === 'string' && message.trim() !== '') {
      return message;
    }
  }

  return fallback;
};
