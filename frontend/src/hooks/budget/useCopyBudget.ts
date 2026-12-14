import { useMutation } from '@tanstack/react-query';
import {
  copyBudget,
  type CopyBudgetBody,
  type CopyBudgetParams,
} from '../../services/budget.service';

interface CopyBudgetVariables {
  params: CopyBudgetParams;
  body: CopyBudgetBody;
}

export const useCopyBudget = () => {
  return useMutation({
    mutationFn: ({ params, body }: CopyBudgetVariables) =>
      copyBudget(params, body),
  });
};
