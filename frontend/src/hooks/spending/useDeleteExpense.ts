import { useMutation } from '@tanstack/react-query';
import {
  deleteExpense,
  type DeleteExpenseParams,
} from '../../services/spending.service';

interface VariableType {
  params: DeleteExpenseParams;
}

export const useDeleteExpense = () => {
  return useMutation({
    mutationFn: ({ params }: VariableType) => deleteExpense(params),
  });
};
