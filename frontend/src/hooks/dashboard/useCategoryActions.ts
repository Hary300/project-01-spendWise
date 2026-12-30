import { useQueryClient } from '@tanstack/react-query';
import type { BudgetItem } from '../../types/budget';
import { useCreateCategory } from '../category/useCreateCategory';
import { useDeleteCategory } from '../category/useDeleteCategory';
import { useEditCategory } from '../category/useEditCategory';
import { getDashboardActionErrorMessage } from '../../utils/dashboardActionUtils';

interface UseCategoryActionsOptions {
  yearMonth: string;
  currentBudget: BudgetItem | undefined;
  setErrorMessage: (message: string) => void;
}

export const useCategoryActions = ({
  yearMonth,
  currentBudget,
  setErrorMessage,
}: UseCategoryActionsOptions) => {
  const queryClient = useQueryClient();
  const {
    mutateAsync: createCategoryMutation,
    isPending: isCreateCategoryPending,
  } = useCreateCategory();
  const {
    mutateAsync: editCategoryMutation,
    isPending: isEditCategoryPending,
  } = useEditCategory();
  const {
    mutateAsync: deleteCategoryMutation,
    isPending: isDeleteCategoryPending,
  } = useDeleteCategory();

  const createCategory = async (name: string): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to add a category.');
      return false;
    }

    if (name.trim() === '') {
      setErrorMessage('Category name is required.');
      return false;
    }

    setErrorMessage('');
    try {
      await createCategoryMutation({
        params: { monthlyBudgetId: currentBudget.id },
        body: { name },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to create category.')
      );
      return false;
    }
  };

  const editCategory = async (
    categoryId: number,
    name: string
  ): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to edit a category.');
      return false;
    }

    if (name.trim() === '') {
      setErrorMessage('Category name is required.');
      return false;
    }

    setErrorMessage('');
    try {
      await editCategoryMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          categoryId,
        },
        body: { name },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to edit category.')
      );
      return false;
    }
  };

  const deleteCategory = async (categoryId: number): Promise<boolean> => {
    if (!currentBudget) {
      setErrorMessage('No budget is available to delete a category.');
      return false;
    }

    setErrorMessage('');
    try {
      await deleteCategoryMutation({
        monthlyBudgetId: currentBudget.id,
        categoryId,
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      return true;
    } catch (error) {
      setErrorMessage(
        getDashboardActionErrorMessage(error, 'Failed to delete category.')
      );
      return false;
    }
  };

  return {
    createCategory,
    editCategory,
    deleteCategory,
    isCreateCategoryPending,
    isEditCategoryPending,
    isDeleteCategoryPending,
  };
};
