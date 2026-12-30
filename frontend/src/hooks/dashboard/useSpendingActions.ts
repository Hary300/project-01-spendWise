import { useQueryClient } from '@tanstack/react-query';
import { useAddExpense } from '../spending/useAddExpense';
import type { BudgetItem } from '../../types/budget';
import { getDashboardActionErrorMessage } from '../../utils/dashboardActionUtils';
import { getAmountError } from '../../utils/amountValidation';
import type { AddExpense } from '../../types/spending';
import { useDeleteExpense } from '../spending/usesDeleteExpense';

interface UseSpendingActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setAmountError: (message: string) => void;
  setDateError: (message: string) => void;
  setErrorMessage: (message: string) => void;
}

export const useSpendingActions = ({
  yearMonth,
  currentBudget,
  setAmountError,
  setDateError,
  setErrorMessage,
}: UseSpendingActionsOptions) => {
  const queryClient = useQueryClient();
  const { mutateAsync: addExpenseMutation, isPending: isAddExpensePending } =
    useAddExpense();
  const {
    mutateAsync: deleteExpenseMutation,
    isPending: isDeleteExpensePending,
  } = useDeleteExpense();

  const addExpense = async (
    allocationId: number,
    value: string,
    spendingDate: string
  ): Promise<AddExpense | null> => {
    setErrorMessage('');

    if (!currentBudget) {
      setErrorMessage('No budget is available to add an expense.');
      return null;
    }

    const amountError = getAmountError(
      value,
      'Amount is required.',
      'Please enter a valid expense amount.'
    );
    const isZeroAmount = !amountError && Number(value) === 0;
    const dateError = spendingDate ? '' : 'Date is required.';

    if (amountError) {
      setAmountError(amountError);
    } else if (isZeroAmount) {
      setAmountError('Expense amount must be greater than zero.');
    } else {
      setAmountError('');
    }

    setDateError(dateError);
    if (amountError || isZeroAmount || dateError) return null;

    try {
      const response = await addExpenseMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          allocationId,
        },
        body: { amount: Number(value), spendingDate },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return response.addedSpending;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to add expense.')
      );
      return null;
    }
  };

  const undoExpense = async (
    allocationId: number,
    spendingId: number
  ): Promise<boolean> => {
    try {
      if (!currentBudget) {
        setErrorMessage('No budget is available to undo this expense.');
        return false;
      }
      setErrorMessage('');
      await deleteExpenseMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          allocationId,
          spendingId,
        },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to undo expense.')
      );
      return false;
    }
  };

  return {
    addExpense,
    undoExpense,
    isAddExpensePending,
    isDeleteExpensePending,
  };
};
