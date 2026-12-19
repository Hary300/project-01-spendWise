import { useMutation } from '@tanstack/react-query';
import {
  editSpentAllocation,
  type EditSpentAllocationBody,
  type EditSpentAllocationParams,
} from '../../services/allocation.service';

interface VariableType {
  params: EditSpentAllocationParams;
  body: EditSpentAllocationBody;
}

export const useEditSpentAllocation = () => {
  return useMutation({
    mutationFn: ({ params, body }: VariableType) =>
      editSpentAllocation(params, body),
  });
};
