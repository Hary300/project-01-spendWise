import { useNavigate } from 'react-router';
import { useAuth } from '../context/auth/useAuth';
import { useSummary } from '../hooks/budget/useSummary';
import { isAxiosError } from 'axios';
import { useState, type SubmitEventHandler } from 'react';
import { useCreateBudget } from '../hooks/budget/useCreateBudget';
import { useQueryClient } from '@tanstack/react-query';
import { useAllBudgets } from '../hooks/budget/useAllBudgets';
import { useCopyBudget } from '../hooks/budget/useCopyBudget';
import MonthNavigation from '../components/dashboard/MonthNavigation';
import CreateBudgetForm from '../components/dashboard/budget/CreateBudgetForm';
import { useEditBudget } from '../hooks/budget/useEditBudget';
import EditBudgetForm from '../components/dashboard/budget/EditBudgetForm';
import { useCreateCategory } from '../hooks/category/useCreateCategory';
import CreateCategoryForm from '../components/dashboard/category/CreateCategoryForm';
import { useEditCategory } from '../hooks/category/useEditCategory';
import type { CategorySummary } from '../types/budget';
import EditCategoryForm from '../components/dashboard/category/EditCategoryForm';
import { useDeleteCategory } from '../hooks/category/useDeleteCategory';
import DeleteCategoryConfirmation from '../components/dashboard/category/DeleteCategoryConfirmation';
import { useEditAllocation } from '../hooks/allocation/useEditAllocation';
import type {
  EditAllocationBody,
  EditAllocationParams,
  EditSpentAllocationBody,
  EditSpentAllocationParams,
} from '../services/allocation.service';
import EditAllocationForm from '../components/dashboard/allocation/EditAllocationForm';
import { useEditSpentAllocation } from '../hooks/allocation/useEditSpentAllocation';
import EditSpentForm from '../components/dashboard/allocation/EditSpentForm';
import { useTheme } from '../context/theme/useTheme';
import CopyBudgetForm from '../components/dashboard/budget/CopyBudgetForm';
import BudgetSummary from '../components/dashboard/budget/BudgetSummary';

interface AllocationToEdit {
  allocationId: number;
  allocationName: string;
  amount: number;
}

const DashboardPage = () => {
  // 1. Navigation  & Auth
  const navigate = useNavigate();
  const { logout } = useAuth();

  // 2. State UI
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');

  const [yearMonth, setYearMonth] = useState(`${year}-${month}`);
  const [showCreateBudget, setShowCreateBudget] = useState(false);
  const [showCopyBudget, setShowCopyBudget] = useState(false);
  const [showEditBudget, setShowEditBudget] = useState(false);
  const [showCreateCategory, setShowCreateCategory] = useState(false);
  const [showEditCategory, setShowEditCategory] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [showEditAllocation, setShowEditAllocation] = useState(false);
  const [showEditSpent, setShowEditSpent] = useState(false);

  const [totalBudget, setTotalBudget] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [sourceMonth, setSourceMonth] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [editCategoryName, setEditCategoryName] = useState('');
  const [allocationAmount, setAllocationAmount] = useState('');
  const [totalSpentInput, setTotalSpentInput] = useState('');

  const [categoryToEdit, setCategoryToEdit] = useState<CategorySummary | null>(
    null
  );
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategorySummary | null>(null);
  const [allocationToEdit, setAllocationToEdit] =
    useState<AllocationToEdit | null>(null);
  const [spentAllocationToEdit, setSpentAllocationToEdit] =
    useState<CategorySummary | null>(null);

  const { theme, toggleTheme } = useTheme();

  // 3. React Query
  const queryClient = useQueryClient();
  const { mutateAsync: createBudgetMutation, isPending: isCreatePending } =
    useCreateBudget();
  const { mutateAsync: copyBudgetMutation, isPending: isCopyPending } =
    useCopyBudget();
  const { data: allBudgetsResponse } = useAllBudgets();
  const {
    data: dashboardSummary,
    isLoading: isDashboardSummaryLoading,
    error: dashboardSummaryError,
  } = useSummary({ month: yearMonth });
  const { mutateAsync: editBudgetMutation, isPending: isEditPending } =
    useEditBudget();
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
  const {
    mutateAsync: editAllocationMutation,
    isPending: isEditAllocationPending,
  } = useEditAllocation();
  const {
    mutateAsync: editSpentAllocation,
    isPending: isEditSpentAllocationPending,
  } = useEditSpentAllocation();

  // 4. Derived Values
  const availableBudgets = allBudgetsResponse?.allBudgets ?? [];
  const sourceBudget = availableBudgets.find(
    (budget) => budget.month === `${sourceMonth}-01`
  );
  const currentBudget = availableBudgets.find(
    (budget) => budget.month === `${yearMonth}-01`
  );

  const [baseYear, baseMonth] = yearMonth.split('-').map(Number);
  const base = new Date(Date.UTC(baseYear, baseMonth - 1, 1));

  const formattedMonth = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
  }).format(base);

  const isOverAllocated = dashboardSummary
    ? dashboardSummary.totalAllocated > dashboardSummary.totalBudget
    : false;

  const isOverSpent = dashboardSummary
    ? dashboardSummary.totalSpent > dashboardSummary.totalBudget
    : false;

  // 5. Event Handlers
  const handleClickLogout = () => {
    logout();
    navigate('/login');
  };

  const handlePreviousMonth = () => {
    const base = new Date(yearMonth);
    const prevMonth = new Date(base.getFullYear(), base.getMonth() - 1);
    const formattedPrevMonth = `${prevMonth.getFullYear()}-${(prevMonth.getMonth() + 1).toString().padStart(2, '0')}`;
    setYearMonth(formattedPrevMonth);
  };

  const handleNextMonth = () => {
    const base = new Date(yearMonth);
    const nextMonth = new Date(base.getFullYear(), base.getMonth() + 1);
    const formattedNextMonth = `${nextMonth.getFullYear()}-${(nextMonth.getMonth() + 1).toString().padStart(2, '0')}`;
    setYearMonth(formattedNextMonth);
  };

  const handleCreateBudget: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    const amount = Number(totalBudget);

    if (totalBudget.trim() === '') {
      setErrorMessage('Please enter a total budget.');
      return;
    }
    if (!Number.isFinite(amount)) {
      setErrorMessage('Please enter a valid budget amount.');
      return;
    }

    if (amount <= 0) {
      setErrorMessage('Budget must be greater than 0.');
      return;
    }

    setErrorMessage('');
    try {
      await createBudgetMutation({
        month: yearMonth,
        totalBudget: amount,
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setShowCreateBudget(false);
      setTotalBudget('');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to create budget.'
        );
      }
    }
  };

  const handleCancelCreateBudget = () => {
    setShowCreateBudget(false);
    setTotalBudget('');
    setErrorMessage('');
  };

  const handleCopyBudget = async (budgetId: number, yearMonth: string) => {
    try {
      await copyBudgetMutation({
        params: { budgetId },
        body: { month: yearMonth },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      setShowCopyBudget(false);
      setSourceMonth('');
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to copy budget.'
        );
      }
    }
  };

  const handleCancelCopyBudget = () => {
    setShowCopyBudget(false);
    setSourceMonth('');
    setErrorMessage('');
  };

  const handleShowEditBudget = () => {
    setErrorMessage('');
    if (!currentBudget) return;
    setShowEditBudget(true);
    setTotalBudget(currentBudget.total_budget);
  };

  const handleEditBudget: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!currentBudget) return;
    const amount = Number(totalBudget);
    if (totalBudget.trim() === '') {
      setErrorMessage('Please enter a total budget.');
      return;
    }
    if (!Number.isFinite(amount)) {
      setErrorMessage('Please enter a valid budget amount.');
      return;
    }

    if (amount <= 0) {
      setErrorMessage('Budget must be greater than 0.');
      return;
    }

    setErrorMessage('');
    try {
      await editBudgetMutation({
        params: { budgetId: currentBudget.id },
        body: { totalBudget: amount },
      });

      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      setShowEditBudget(false);
      setTotalBudget('');
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to edit budget.'
        );
      }
    }
  };

  const handleCancelEditBudget = () => {
    setShowEditBudget(false);
    setTotalBudget('');
    setErrorMessage('');
  };

  const handleShowCreateCategory = () => {
    setErrorMessage('');
    setShowCreateCategory(true);
  };

  const handleCreateCategory: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!currentBudget) return;
    if (categoryName.trim() === '') {
      setErrorMessage('Category name is required.');
      return;
    }
    setErrorMessage('');
    try {
      await createCategoryMutation({
        params: { monthlyBudgetId: currentBudget.id },
        body: { name: categoryName },
      });

      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setCategoryName('');
      setShowCreateCategory(false);
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to create category.'
        );
      }
    }
  };

  const handleCancelCreateCategory = () => {
    setShowCreateCategory(false);
    setCategoryName('');
    setErrorMessage('');
  };

  const handleShowEditCategory = (category: CategorySummary) => {
    setErrorMessage('');
    setCategoryToEdit(category);
    setEditCategoryName(category.categoryName);
    setShowEditCategory(true);
  };

  const handleEditCategory: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!currentBudget) return;
    if (!categoryToEdit) return;
    if (editCategoryName.trim() === '') {
      setErrorMessage('Category name is required.');
      return;
    }
    setErrorMessage('');
    try {
      await editCategoryMutation({
        params: {
          monthlyBudgetId: currentBudget.id,
          categoryId: categoryToEdit.id,
        },
        body: { name: editCategoryName },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setEditCategoryName('');
      setShowEditCategory(false);
      setCategoryToEdit(null);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to edit category.'
        );
      }
    }
  };

  const handleCancelEditCategory = () => {
    setShowEditCategory(false);
    setEditCategoryName('');
    setCategoryToEdit(null);
    setErrorMessage('');
  };

  const handleShowDeleteCategory = (category: CategorySummary) => {
    setErrorMessage('');
    setCategoryToDelete(category);
    setShowDeleteConfirmation(true);
  };

  const handleDeleteCategory = async () => {
    if (!currentBudget) return;
    if (!categoryToDelete) return;
    setErrorMessage('');
    try {
      await deleteCategoryMutation({
        monthlyBudgetId: currentBudget.id,
        categoryId: categoryToDelete.id,
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setCategoryToDelete(null);
      setShowDeleteConfirmation(false);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to delete category.'
        );
      }
    }
  };

  const handleCancelDeleteCategory = () => {
    setShowDeleteConfirmation(false);
    setCategoryToDelete(null);
    setErrorMessage('');
  };

  const handleShowEditAllocation = (category: CategorySummary) => {
    setErrorMessage('');
    setAllocationToEdit({
      allocationId: category.allocationId,
      allocationName: category.categoryName,
      amount: category.amount,
    });

    setAllocationAmount(String(category.amount));
    setShowEditAllocation(true);
  };

  const handleEditAllocation: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!currentBudget || !allocationToEdit) return;
    if (allocationAmount.trim() === '') {
      setErrorMessage('Amount is required.');
      return;
    }

    const amount = Number(allocationAmount);

    if (!Number.isFinite(amount)) {
      setErrorMessage('Please enter a valid allocation amount.');
      return;
    }

    if (amount < 0) {
      setErrorMessage('Amount cannot be negative.');
      return;
    }

    setErrorMessage('');
    try {
      const params: EditAllocationParams = {
        monthlyBudgetId: currentBudget.id,
        allocationId: allocationToEdit.allocationId,
      };
      const body: EditAllocationBody = {
        amount,
      };
      await editAllocationMutation({ params, body });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setShowEditAllocation(false);
      setAllocationToEdit(null);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to edit allocation.'
        );
      }
    }
  };

  const handleCancelEditAllocation = () => {
    setShowEditAllocation(false);
    setAllocationToEdit(null);
    setAllocationAmount('');
    setErrorMessage('');
  };

  const handleShowEditSavingsAllocation = () => {
    setErrorMessage('');
    if (!dashboardSummary) return;
    setAllocationToEdit({
      allocationId: dashboardSummary.savingsAllocationId,
      allocationName: 'Savings',
      amount: dashboardSummary.plannedSavings,
    });
    setAllocationAmount(String(dashboardSummary.plannedSavings));
    setShowEditAllocation(true);
  };

  const handleShowEditSpent = (category: CategorySummary) => {
    setErrorMessage('');
    setSpentAllocationToEdit(category);
    setTotalSpentInput(String(category.categorySpent));
    setShowEditSpent(true);
  };

  const handleEditSpent: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!currentBudget) return;
    if (!spentAllocationToEdit) return;
    if (totalSpentInput.trim() === '') {
      setErrorMessage('Total spent is required.');
      return;
    }

    const amount = Number(totalSpentInput.trim());
    if (!Number.isFinite(amount)) {
      setErrorMessage('Please enter a valid total spent amount.');
      return;
    }
    if (amount < 0) {
      setErrorMessage('Amount cannot be negative.');
      return;
    }

    setErrorMessage('');
    try {
      const params: EditSpentAllocationParams = {
        monthlyBudgetId: currentBudget.id,
        allocationId: spentAllocationToEdit.allocationId,
      };

      const body: EditSpentAllocationBody = {
        totalSpent: amount,
      };
      await editSpentAllocation({ params, body });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setSpentAllocationToEdit(null);
      setTotalSpentInput('');
      setShowEditSpent(false);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to edit total spent.'
        );
      }
    }
  };

  const handleCancelEditSpent = () => {
    setShowEditSpent(false);
    setSpentAllocationToEdit(null);
    setTotalSpentInput('');
    setErrorMessage('');
  };

  return (
    <div className='bg-background text-text-primary'>
      <h1>Dashboard</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} Mode
      </button>
      <MonthNavigation
        formattedMonth={formattedMonth}
        onNext={handleNextMonth}
        onPrevious={handlePreviousMonth}
      />
      {isDashboardSummaryLoading ? (
        <p>Loading...</p>
      ) : isAxiosError(dashboardSummaryError) &&
        dashboardSummaryError.response?.status === 404 ? (
        <>
          <p>No budget set.</p>
          <button
            onClick={() => setShowCreateBudget(true)}
            className='bg-blue-500'
          >
            Create Budget
          </button>
          <button
            onClick={() => setShowCopyBudget(true)}
            className='bg-blue-500'
          >
            Copy Existing Budget
          </button>
          {showCreateBudget && (
            <CreateBudgetForm
              onSubmit={handleCreateBudget}
              errorMessage={errorMessage}
              totalBudget={totalBudget}
              onTotalBudgetChange={setTotalBudget}
              isPending={isCreatePending}
              onCancel={handleCancelCreateBudget}
            />
          )}
          {showCopyBudget && (
            <CopyBudgetForm
              sourceMonth={sourceMonth}
              sourceBudget={sourceBudget}
              onCopy={handleCopyBudget}
              yearMonth={yearMonth}
              onSourceMonthChange={setSourceMonth}
              availableBudgets={availableBudgets}
              onCancel={handleCancelCopyBudget}
              isCopyPending={isCopyPending}
            />
          )}
        </>
      ) : dashboardSummaryError ? (
        <p>Failed to load dashboard.</p>
      ) : (
        dashboardSummary && (
          <>
            <BudgetSummary
              dashboardSummary={dashboardSummary}
              onEditTotalBudget={handleShowEditBudget}
              onAddCategory={handleShowCreateCategory}
              onEditCategory={handleShowEditCategory}
              onDeleteCategory={handleShowDeleteCategory}
              onEditCategoryAllocation={handleShowEditAllocation}
              onEditSavingsAllocation={handleShowEditSavingsAllocation}
              onEditSpent={handleShowEditSpent}
            />
            {showEditBudget && (
              <EditBudgetForm
                onSubmit={handleEditBudget}
                totalBudget={totalBudget}
                onTotalBudgetChange={setTotalBudget}
                onCancel={handleCancelEditBudget}
                isEditPending={isEditPending}
              />
            )}
            {showCreateCategory && (
              <CreateCategoryForm
                categoryName={categoryName}
                onCategoryNameChange={setCategoryName}
                onCancel={handleCancelCreateCategory}
                onSubmit={handleCreateCategory}
                isPending={isCreateCategoryPending}
                errorMessage={errorMessage}
              />
            )}
            {showEditCategory && (
              <EditCategoryForm
                onSubmit={handleEditCategory}
                currentName={editCategoryName}
                onEditCategoryNameChange={setEditCategoryName}
                onCancel={handleCancelEditCategory}
                isPending={isEditCategoryPending}
                errorMessage={errorMessage}
              />
            )}
            {showDeleteConfirmation && categoryToDelete && (
              <DeleteCategoryConfirmation
                onConfirm={handleDeleteCategory}
                categoryName={categoryToDelete.categoryName}
                onCancel={handleCancelDeleteCategory}
                isPending={isDeleteCategoryPending}
                errorMessage={errorMessage}
              />
            )}
            {showEditAllocation && allocationToEdit && (
              <EditAllocationForm
                onSubmit={handleEditAllocation}
                onCancel={handleCancelEditAllocation}
                currentAmount={allocationAmount}
                onEditAllocationChange={setAllocationAmount}
                isPending={isEditAllocationPending}
                allocationName={allocationToEdit.allocationName}
                errorMessage={errorMessage}
              />
            )}
            {showEditSpent && spentAllocationToEdit && (
              <EditSpentForm
                onSubmit={handleEditSpent}
                categoryName={spentAllocationToEdit.categoryName}
                currentTotalSpent={totalSpentInput}
                onEditSpentChange={setTotalSpentInput}
                errorMessage={errorMessage}
                isPending={isEditSpentAllocationPending}
                onCancel={handleCancelEditSpent}
              />
            )}
            {isOverAllocated && (
              <p>
                Your total allocations exceed your monthly budget. Please adjust
                your allocations.
              </p>
            )}
            {isOverSpent && (
              <p>
                Your total spending exceeds your monthly budget. You have
                overspent your budget.
              </p>
            )}
          </>
        )
      )}

      <button onClick={handleClickLogout} className='bg-red-500'>
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;
