import api from '../api/axiosInstance';
import type {
  CreateCategoryResponse,
  DeleteCategoryResponse,
  EditCategoryResponse,
} from '../types/category';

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

export interface EditCategoryParams {
  monthlyBudgetId: number;
  categoryId: number;
}

export interface EditCategoryBody {
  name: string;
}

export const editCategory = async (
  params: EditCategoryParams,
  body: EditCategoryBody
): Promise<EditCategoryResponse> => {
  const response = await api.patch<EditCategoryResponse>(
    `/categories/${params.monthlyBudgetId}/${params.categoryId}`,
    body
  );
  return response.data;
};

export type DeleteCategoryParams = EditCategoryParams;

export const deleteCategory = async (
  params: DeleteCategoryParams
): Promise<DeleteCategoryResponse> => {
  const response = await api.delete<DeleteCategoryResponse>(
    `/categories/${params.monthlyBudgetId}/${params.categoryId}`
  );
  return response.data;
};
