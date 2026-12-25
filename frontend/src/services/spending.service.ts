import api from '../api/axiosInstance';
import type {
  AddExpenseResponse,
  DeleteExpenseResponse,
} from '../types/spending';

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

export interface DeleteExpenseParams extends AddExpenseParams {
  spendingId: number;
}

export const deleteExpense = async (
  params: DeleteExpenseParams
): Promise<DeleteExpenseResponse> => {
  const response = await api.delete<DeleteExpenseResponse>(
    `/spending/${params.monthlyBudgetId}/${params.allocationId}/${params.spendingId}`
  );

  return response.data;
};
