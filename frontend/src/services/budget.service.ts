import api from '../api/axiosInstance';
import type { CreateBudgetResponse, DashboardSummary } from '../types/budget';

export interface GetSummaryParams {
  month: string;
}

export const getSummary = async ({
  month,
}: GetSummaryParams): Promise<DashboardSummary> => {
  const response = await api.get<DashboardSummary>(`/budgets/${month}/summary`);

  return response.data;
};

export interface CreateBudgetBody {
  month: string;
  totalBudget: number;
}
export const createBudget = async ({
  month,
  totalBudget,
}: CreateBudgetBody): Promise<CreateBudgetResponse> => {
  const response = await api.post<CreateBudgetResponse>('/budgets', {
    month,
    totalBudget,
  });
  return response.data;
};
