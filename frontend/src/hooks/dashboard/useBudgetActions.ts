import { useQueryClient } from '@tanstack/react-query';
import { useCreateBudget } from '../budget/useCreateBudget';
import { useCopyBudget } from '../budget/useCopyBudget';
import { useEditBudget } from '../budget/useEditBudget';
import type { BudgetItem } from '../../types/budget';
import { getDashboardActionErrorMessage } from './dashboardActionUtils';
import { getAmountError } from '../../utils/amountValidation';

interface UseBudgetActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setErrorMessage: (message: string) => void;
}

// const getAmountError = (value: string): string | null => {
//   if (value.trim() === '') {
//     return 'Please enter a total budget.';
//   }

//   const amount = Number(value);
//   if (!Number.isFinite(amount)) {
//     return 'Please enter a valid budget amount.';
//   }

//   if (amount <= 0) {
//     return 'Budget must be greater than 0.';
//   }

//   return null;
// };

export const useBudgetActions = ({
  yearMonth,
  currentBudget,
  setErrorMessage,
}: UseBudgetActionsOptions) => {
  const queryClient = useQueryClient();
  const { mutateAsync: createBudgetMutation, isPending: isCreatePending } =
    useCreateBudget();
  const { mutateAsync: copyBudgetMutation, isPending: isCopyPending } =
    useCopyBudget();
  const { mutateAsync: editBudgetMutation, isPending: isEditPending } =
    useEditBudget();

  const createBudget = async (value: string): Promise<boolean> => {
    const amountError = getAmountError(
      value,
      'Amount is required.',
      'Please enter a valid budget amount.'
    );

    if (amountError) {
      setErrorMessage(amountError);
      return false;
    }

    if (Number(value) === 0) {
      setErrorMessage('BUdget amount must be greater than zero.');
      return false;
    }

    setErrorMessage('');
    try {
      await createBudgetMutation({
        month: yearMonth,
        totalBudget: Number(value),
      });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to create budget.')
      );
      return false;
    }
  };

  const copyBudget = async (
    budgetId: number,
    targetMonth: string
  ): Promise<boolean> => {
    setErrorMessage('');
    try {
      await copyBudgetMutation({
        params: { budgetId },
        body: { month: targetMonth },
      });
      await queryClient.invalidateQueries({
        queryKey: ['summary', targetMonth],
      });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to copy budget.')
      );
      return false;
    }
  };

  const editBudget = async (value: string): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to edit.');
      return false;
    }

    const amountError = getAmountError(
      value,
      'Amount is required.',
      'Please enter a valid budget amount.'
    );

    if (amountError) {
      setErrorMessage(amountError);
      return false;
    }

    if (Number(value) === 0) {
      setErrorMessage('BUdget amount must be greater than zero.');
      return false;
    }

    setErrorMessage('');
    try {
      await editBudgetMutation({
        params: { budgetId: currentBudget.id },
        body: { totalBudget: Number(value) },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to edit budget.')
      );
      return false;
    }
  };

  return {
    createBudget,
    copyBudget,
    editBudget,
    isCreatePending,
    isCopyPending,
    isEditPending,
  };
};
