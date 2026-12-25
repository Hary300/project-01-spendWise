import { useQueryClient } from '@tanstack/react-query';
import { useAddExpense } from '../spending/useAddExpense';
import type { BudgetItem } from '../../types/budget';
import { getDashboardActionErrorMessage } from './dashboardActionUtils';
import { getAmountError } from '../../lib/amountValidation';

interface UseSpendingActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setErrorMessage: (message: string) => void;
}

export const useSpendingActions = ({
  yearMonth,
  currentBudget,
  setErrorMessage,
}: UseSpendingActionsOptions) => {
  const queryClient = useQueryClient();
  const { mutateAsync: addExpenseMutation, isPending: isAddExpensePending } =
    useAddExpense();

  const addExpense = async (
    allocationId: number,
    value: string,
    spendingDate: string
  ): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to add an expense.');
      return false;
    }

    const amountError = getAmountError(
      value,
      'Amount is required.',
      'Please enter a valid expense amount.'
    );

    if (amountError) {
      setErrorMessage(amountError);
      return false;
    }

    if (Number(value) === 0) {
      setErrorMessage('Expense amount must be greater than zero.');
      return false;
    }

    setErrorMessage('');
    try {
      await addExpenseMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          allocationId,
        },
        body: { amount: Number(value), spendingDate },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to add expense.')
      );
      return false;
    }
  };
  return {
    addExpense,
    isAddExpensePending,
  };
};
