import api from '../api/axiosInstance';
import type { CreateCategoryResponse } from '../types/category';

export interface CreateCategoryParams {
  monthlyBudgetId: number;
}

export interface CreateCategoryBody {
  name: string;
}

export const createCategory = async (
  params: CreateCategoryParams,
  body: CreateCategoryBody
): Promise<CreateCategoryResponse> => {
  const response = await api.post<CreateCategoryResponse>(
    `/categories/${params.monthlyBudgetId}`,
    body
  );
  return response.data;
};
