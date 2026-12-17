import api from '../api/axiosInstance';
import type {
  AllBudgetsResponse,
  CopyBudgetResponse,
  CreateBudgetResponse,
  DashboardSummary,
  EditBudgetResponse,
} from '../types/budget';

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

export interface CopyBudgetParams {
  budgetId: number;
}

export interface CopyBudgetBody {
  month: string;
}

export const copyBudget = async (
  params: CopyBudgetParams,
  body: CopyBudgetBody
): Promise<CopyBudgetResponse> => {
  const response = await api.post<CopyBudgetResponse>(
    `/budgets/${params.budgetId}/copy`,
    body
  );
  return response.data;
};

export const getAllBudgets = async (): Promise<AllBudgetsResponse> => {
  const response = await api.get<AllBudgetsResponse>('/budgets');
  return response.data;
};

export interface EditBudgetParams {
  budgetId: number;
}

export interface EditBudgetBody {
  totalBudget: number;
}

export const editBudget = async (
  params: EditBudgetParams,
  body: EditBudgetBody
): Promise<EditBudgetResponse> => {
  const response = await api.patch<EditBudgetResponse>(
    `/budgets/${params.budgetId}`,
    body
  );
  return response.data;
};
