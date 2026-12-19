import { useMutation } from '@tanstack/react-query';
import {
  editAllocation,
  type EditAllocationBody,
  type EditAllocationParams,
} from '../../services/allocation.service';

interface VariableType {
  params: EditAllocationParams;
  body: EditAllocationBody;
}

export const useEditAllocation = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) =>
      editAllocation(
        {
          monthlyBudgetId: params.monthlyBudgetId,
          allocationId: params.allocationId,
        },
        body
      ),
  });
};
