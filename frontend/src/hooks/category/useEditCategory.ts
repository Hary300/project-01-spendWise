import { useMutation } from '@tanstack/react-query';
import {
  editCategory,
  type EditCategoryBody,
  type EditCategoryParams,
} from '../../services/category.service';

interface VariableType {
  params: EditCategoryParams;
  body: EditCategoryBody;
}

export const useEditCategory = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) => editCategory(params, body),
  });
};
