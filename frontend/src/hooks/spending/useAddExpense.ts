import { useMutation } from '@tanstack/react-query';
import {
  addExpense,
  type AddExpenseBody,
  type AddExpenseParams,
} from '../../services/spending.service';

interface VariableType {
  params: AddExpenseParams;
  body: AddExpenseBody;
}

export const useAddExpense = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) => addExpense(params, body),
  });
};
