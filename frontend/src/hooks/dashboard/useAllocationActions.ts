import { useQueryClient } from '@tanstack/react-query';
import type { BudgetItem } from '../../types/budget';
import { useEditAllocation } from '../allocation/useEditAllocation';
import { useEditSpentAllocation } from '../allocation/useEditSpentAllocation';
import { getDashboardActionErrorMessage } from './dashboardActionUtils';

interface UseAllocationActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setErrorMessage: (message: string) => void;
}

const getAmountError = (
  value: string,
  requiredMessage: string,
  invalidMessage: string
): string | null => {
  if (value.trim() === '') {
    return requiredMessage;
  }

  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return invalidMessage;
  }

  if (amount < 0) {
    return 'Amount cannot be negative.';
  }

  return null;
};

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
  const {
    mutateAsync: editSpentAllocationMutation,
    isPending: isEditSpentAllocationPending,
  } = useEditSpentAllocation();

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
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to edit allocation.')
      );
      return false;
    }
  };

  const editSpent = async (
    allocationId: number,
    value: string
  ): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to edit spending.');
      return false;
    }

    const amountError = getAmountError(
      value,
      'Total spent is required.',
      'Please enter a valid total spent amount.'
    );
    if (amountError) {
      setErrorMessage(amountError);
      return false;
    }

    setErrorMessage('');
    try {
      await editSpentAllocationMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          allocationId,
        },
        body: { totalSpent: Number(value.trim()) },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to edit total spent.')
      );
      return false;
    }
  };

  return {
    editAllocation,
    editSpent,
    isEditAllocationPending,
    isEditSpentAllocationPending,
  };
};
