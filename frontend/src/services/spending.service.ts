import api from '../api/axiosInstance';
import type { AddExpense } from '../types/spending';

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
): Promise<AddExpense> => {
  const response = await api.post<AddExpense>(
    `/spending/${params.monthlyBudgetId}/${params.allocationId}`,
    body
  );
  return response.data;
};
