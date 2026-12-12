import api from '../api/axiosInstance';
import type { DashboardSummary } from '../types/budget';

export interface GetSummaryParams {
  month: string;
}

export const getSummary = async ({
  month,
}: GetSummaryParams): Promise<DashboardSummary> => {
  const response = await api.get<DashboardSummary>(`/budgets/${month}/summary`);

  return response.data;
};
