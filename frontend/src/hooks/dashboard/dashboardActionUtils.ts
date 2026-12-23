import { isAxiosError } from 'axios';

export const getDashboardActionErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (!isAxiosError<{ message?: string }>(error)) {
    throw error;
  }

  return error.response?.data.message ?? fallback;
};
