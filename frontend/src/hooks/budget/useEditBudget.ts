import { useMutation } from '@tanstack/react-query';
import {
  editBudget,
  type EditBudgetBody,
  type EditBudgetParams,
} from '../../services/budget.service';

interface VariableType {
  params: EditBudgetParams;
  body: EditBudgetBody;
}

export const useEditBudget = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) => editBudget(params, body),
  });
};
