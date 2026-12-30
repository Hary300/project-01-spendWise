import { useQueryClient } from '@tanstack/react-query';
import type { BudgetItem } from '../../types/budget';
import { useEditAllocation } from '../allocation/useEditAllocation';
import { getDashboardActionErrorMessage } from '../../utils/dashboardActionUtils';
import { getAmountError } from '../../utils/amountValidation';

interface UseAllocationActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setErrorMessage: (message: string) => void;
}

export const useAllocationActions = ({
  yearMonth,
  currentBudget,
  setErrorMessage,
}: UseAllocationActionsOptions) => {
  const queryClient = useQueryClient();
  const {
    mutateAsync: editAllocationMutation,
    isPending: isEditAllocationPending,
  } = useEditAllocation();

  const editAllocation = async (
    allocationId: number,
    value: string
  ): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to edit an allocation.');
      return false;
    }

    const amountError = getAmountError(
      value,
      'Amount is required.',
      'Please enter a valid allocation amount.'
    );

    if (amountError) {
      setErrorMessage(amountError);
      return false;
    }

    setErrorMessage('');
    try {
      await editAllocationMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          allocationId,
        },
        body: { amount: Number(value) },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to edit allocation.')
      );
      return false;
    }
  };

  return {
    editAllocation,
    isEditAllocationPending,
  };
};
