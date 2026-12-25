import api from '../api/axiosInstance';
import type { AddExpenseResponse } from '../types/spending';

export interface AddExpenseParams {
  monthlyBudgetId: number;
  allocationId: number;
}
export interface AddExpenseBody {
  amount: number;
  spendingDate: string;
}

export const addExpense = async (
  params: AddExpenseParams,
  body: AddExpenseBody
): Promise<AddExpenseResponse> => {
  const response = await api.post<AddExpenseResponse>(
    `/spending/${params.monthlyBudgetId}/${params.allocationId}`,
    body
  );
  return response.data;
};
