import { useNavigate } from 'react-router';
import { useAuth } from '../context/auth/useAuth';
import { useSummary } from '../hooks/budget/useSummary';
import { isAxiosError } from 'axios';
import { useState, type SubmitEventHandler } from 'react';
import { useAllBudgets } from '../hooks/budget/useAllBudgets';
import MonthNavigation from '../components/dashboard/MonthNavigation';
import CreateBudgetForm from '../components/dashboard/budget/CreateBudgetForm';
import EditBudgetForm from '../components/dashboard/budget/EditBudgetForm';
import CreateCategoryForm from '../components/dashboard/category/CreateCategoryForm';
import type { CategorySummary } from '../types/budget';
import EditCategoryForm from '../components/dashboard/category/EditCategoryForm';
import DeleteCategoryConfirmation from '../components/dashboard/category/DeleteCategoryConfirmation';
import EditAllocationForm from '../components/dashboard/allocation/EditAllocationForm';
import EditSpentForm from '../components/dashboard/allocation/EditSpentForm';
import { useTheme } from '../context/theme/useTheme';
import CopyBudgetForm from '../components/dashboard/budget/CopyBudgetForm';
import BudgetSummary from '../components/dashboard/budget/BudgetSummary';
import { useDashboardMonth } from '../hooks/dashboard/useDashboardMonth';
import { useBudgetActions } from '../hooks/dashboard/useBudgetActions';
import { useCategoryActions } from '../hooks/dashboard/useCategoryActions';
import { useAllocationActions } from '../hooks/dashboard/useAllocationActions';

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

  const { yearMonth, formattedMonth, goToNextMonth, goToPreviousMonth } =
    useDashboardMonth();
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
  const { data: allBudgetsResponse } = useAllBudgets();
  const {
    data: dashboardSummary,
    isLoading: isDashboardSummaryLoading,
    error: dashboardSummaryError,
  } = useSummary({ month: yearMonth });

  // 4. Derived Values
  const availableBudgets = allBudgetsResponse?.allBudgets ?? [];
  const sourceBudget = availableBudgets.find(
    (budget) => budget.month === `${sourceMonth}-01`
  );
  const currentBudget = availableBudgets.find(
    (budget) => budget.month === `${yearMonth}-01`
  );
  const {
    createBudget,
    copyBudget,
    editBudget,
    isCreatePending,
    isCopyPending,
    isEditPending,
  } = useBudgetActions({ yearMonth, currentBudget, setErrorMessage });
  const {
    createCategory,
    editCategory,
    deleteCategory,
    isCreateCategoryPending,
    isEditCategoryPending,
    isDeleteCategoryPending,
  } = useCategoryActions({ yearMonth, currentBudget, setErrorMessage });
  const {
    editAllocation,
    editSpent,
    isEditAllocationPending,
    isEditSpentAllocationPending,
  } = useAllocationActions({ yearMonth, currentBudget, setErrorMessage });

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

  const handleCreateBudget: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (await createBudget(totalBudget)) {
      setShowCreateBudget(false);
      setTotalBudget('');
    }
  };

  const handleCancelCreateBudget = () => {
    setShowCreateBudget(false);
    setTotalBudget('');
    setErrorMessage('');
  };

  const handleCopyBudget = async (budgetId: number, yearMonth: string) => {
    if (await copyBudget(budgetId, yearMonth)) {
      setShowCopyBudget(false);
      setSourceMonth('');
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
    if (await editBudget(totalBudget)) {
      setShowEditBudget(false);
      setTotalBudget('');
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
    if (await createCategory(categoryName)) {
      setCategoryName('');
      setShowCreateCategory(false);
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
    if (!categoryToEdit) return;
    if (await editCategory(categoryToEdit.id, editCategoryName)) {
      setEditCategoryName('');
      setShowEditCategory(false);
      setCategoryToEdit(null);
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
    if (!categoryToDelete) return;
    if (await deleteCategory(categoryToDelete.id)) {
      setCategoryToDelete(null);
      setShowDeleteConfirmation(false);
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
    if (!allocationToEdit) return;
    if (await editAllocation(allocationToEdit.allocationId, allocationAmount)) {
      setShowEditAllocation(false);
      setAllocationToEdit(null);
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
    if (!spentAllocationToEdit) return;
    if (await editSpent(spentAllocationToEdit.allocationId, totalSpentInput)) {
      setSpentAllocationToEdit(null);
      setTotalSpentInput('');
      setShowEditSpent(false);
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
        onNext={goToNextMonth}
        onPrevious={goToPreviousMonth}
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
