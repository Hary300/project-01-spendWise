import { useMutation } from '@tanstack/react-query';
import {
  deleteCategory,
  type DeleteCategoryParams,
} from '../../services/category.service';

export const useDeleteCategory = () => {
  return useMutation({
    mutationFn: (params: DeleteCategoryParams) => deleteCategory(params),
  });
};
