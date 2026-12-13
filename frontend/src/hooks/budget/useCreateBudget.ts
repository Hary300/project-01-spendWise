import { useMutation } from '@tanstack/react-query';
import { createBudget } from '../../services/budget.service';

export const useCreateBudget = () => {
  return useMutation({
    mutationFn: createBudget,
  });
};
