import { useMutation } from '@tanstack/react-query';
import {
  createCategory,
  type CreateCategoryBody,
  type CreateCategoryParams,
} from '../../services/category.service';

interface VariableType {
  params: CreateCategoryParams;
  body: CreateCategoryBody;
}

export const useCreateCategory = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) =>
      createCategory(params, body),
  });
};
