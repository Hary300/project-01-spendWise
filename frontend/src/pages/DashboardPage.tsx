import { isAxiosError } from 'axios';
import { useState, type SubmitEventHandler } from 'react';
import BudgetSummary from '../components/dashboard/budget/BudgetSummary';
import CopyBudgetForm from '../components/dashboard/budget/CopyBudgetForm';
import CreateBudgetForm from '../components/dashboard/budget/CreateBudgetForm';
import EditAllocationForm from '../components/dashboard/allocation/EditAllocationForm';
import CreateCategoryForm from '../components/dashboard/category/CreateCategoryForm';
import DeleteCategoryConfirmation from '../components/dashboard/category/DeleteCategoryConfirmation';
import { useAllBudgets } from '../hooks/budget/useAllBudgets';
import { useSummary } from '../hooks/budget/useSummary';
import { useAllocationActions } from '../hooks/dashboard/useAllocationActions';
import { useBudgetActions } from '../hooks/dashboard/useBudgetActions';
import { useCategoryActions } from '../hooks/dashboard/useCategoryActions';
import type { CategorySummary } from '../types/budget';
import AddExpenseForm from '../components/dashboard/spending/AddExpenseForm';
import { useSpendingActions } from '../hooks/dashboard/useSpendingActions';
import type { AddExpense } from '../types/spending';
import ExpenseSuccessModal from '../components/dashboard/spending/ExpenseSuccessModal';
import Modal from '../components/dashboard/Modal';
import EditTotalBudgetForm from '../components/dashboard/budget/EditTotalBudgetForm';
import EditCategoryNameForm from '../components/dashboard/category/EditCategoryNameForm';
import AllocationRequiredModal from '../components/dashboard/allocation/AllocationRequiredModal';
import { AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/auth/useAuth';

interface AllocationToEdit {
  allocationId: number;
  allocationName: string;
  amount: number;
}

interface DashboardPageProps {
  yearMonth: string;
  formattedMonth: string;
}

const DashboardPage = ({ yearMonth, formattedMonth }: DashboardPageProps) => {
  const { user } = useAuth();

  const [showCreateBudget, setShowCreateBudget] = useState(false);
  const [showCopyBudget, setShowCopyBudget] = useState(false);
  const [showEditTotalBudget, setShowEditTotalBudget] = useState(false);

  const [showCreateCategory, setShowCreateCategory] = useState(false);
  const [showEditCategoryName, setShowEditCategoryName] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  const [showEditAllocation, setShowEditAllocation] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);

  const [totalBudget, setTotalBudget] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [sourceMonth, setSourceMonth] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [editCategoryName, setEditCategoryName] = useState('');
  const [allocationAmount, setAllocationAmount] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [spendingDate, setSpendingDate] = useState('');

  const [amountError, setAmountError] = useState('');
  const [dateError, setDateError] = useState('');

  const [categoryToEdit, setCategoryToEdit] = useState<CategorySummary | null>(
    null
  );
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategorySummary | null>(null);
  const [allocationToEdit, setAllocationToEdit] =
    useState<AllocationToEdit | null>(null);
  const [categoryToAddExpense, setCategoryToAddExpense] =
    useState<CategorySummary | null>(null);
  const [expenseSuccessData, setExpenseSuccessData] = useState<{
    expense: AddExpense;
    categoryName: string;
    previousSpent: number;
    allocationId: number;
  } | null>(null);
  const [categoryWithZeroAllocation, setCategoryWithZeroAllocation] =
    useState<CategorySummary | null>(null);

  const { data: allBudgetsResponse } = useAllBudgets();
  const {
    data: dashboardSummary,
    isLoading: isDashboardSummaryLoading,
    error: dashboardSummaryError,
  } = useSummary({ month: yearMonth });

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
  const { editAllocation, isEditAllocationPending } = useAllocationActions({
    yearMonth,
    currentBudget,
    setErrorMessage,
  });
  const {
    addExpense,
    undoExpense,
    isAddExpensePending,
    isDeleteExpensePending,
  } = useSpendingActions({
    yearMonth,
    currentBudget,
    setErrorMessage,
    setAmountError,
    setDateError,
  });

  const isOverAllocated = dashboardSummary
    ? dashboardSummary.totalAllocated > dashboardSummary.totalBudget
    : false;

  const isOverSpent = dashboardSummary
    ? dashboardSummary.totalSpent > dashboardSummary.totalBudget
    : false;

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

  const handleShowEditTotalBudget = () => {
    setErrorMessage('');
    if (!currentBudget) return;
    setShowEditTotalBudget(true);
    setTotalBudget(currentBudget.total_budget);
  };

  const handleEditTotalBudget: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (await editBudget(totalBudget)) {
      setShowEditTotalBudget(false);
      setTotalBudget('');
    }
  };

  const handleCancelEditTotalBudget = () => {
    setShowEditTotalBudget(false);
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

  const handleShowEditCategoryName = (category: CategorySummary) => {
    setErrorMessage('');
    setCategoryToEdit(category);
    setEditCategoryName(category.categoryName);
    setShowEditCategoryName(true);
  };

  const handleEditCategoryName: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!categoryToEdit) return;
    if (editCategoryName.trim() === categoryToEdit.categoryName.trim()) return;

    if (await editCategory(categoryToEdit.id, editCategoryName)) {
      setEditCategoryName('');
      setShowEditCategoryName(false);
      setCategoryToEdit(null);
    }
  };

  const handleCancelEditCategoryName = () => {
    setShowEditCategoryName(false);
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

  const handleShowAddExpense = (category: CategorySummary) => {
    setErrorMessage('');
    setAmountError('');
    setDateError('');
    if (category.amount === 0) {
      setCategoryWithZeroAllocation(category);
      return;
    }
    setCategoryToAddExpense(category);
    setExpenseAmount('');
    setSpendingDate('');
    setShowAddExpense(true);
  };

  const handleAddExpense: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    if (!categoryToAddExpense) return;

    const addedExpense = await addExpense(
      categoryToAddExpense.allocationId,
      expenseAmount,
      spendingDate
    );

    if (!addedExpense) return;

    setAmountError('');
    setDateError('');

    setExpenseSuccessData({
      expense: addedExpense,
      categoryName: categoryToAddExpense.categoryName,
      previousSpent: categoryToAddExpense.categorySpent,
      allocationId: categoryToAddExpense.allocationId,
    });

    setCategoryToAddExpense(null);
    setExpenseAmount('');
    setSpendingDate('');
    setShowAddExpense(false);
  };

  const handleCancelAddExpense = () => {
    setShowAddExpense(false);
    setCategoryToAddExpense(null);
    setExpenseAmount('');
    setSpendingDate('');
    setAmountError('');
    setDateError('');
    setErrorMessage('');
  };

  const handleUndoExpense = async () => {
    if (!expenseSuccessData) return;

    const isSuccessToDelete = await undoExpense(
      expenseSuccessData.allocationId,
      expenseSuccessData.expense.id
    );

    if (isSuccessToDelete) {
      setExpenseSuccessData(null);
    }
  };

  const handleCloseAllocationRequired = () => {
    setCategoryWithZeroAllocation(null);
  };

  const handleSetAllocation = () => {
    if (!categoryWithZeroAllocation) return;

    handleShowEditAllocation(categoryWithZeroAllocation);
    handleCloseAllocationRequired();
  };

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-xl font-semibold text-text-primary'>Dashboard</h1>
      {isDashboardSummaryLoading ? (
        <div className='flex min-h-60 items-center justify-center'>
          <div className='flex items-center gap-3 text-text-muted'>
            <div className='h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary'></div>
            <p className='text-sm'>Loading dashboard...</p>
          </div>
        </div>
      ) : isAxiosError(dashboardSummaryError) &&
        dashboardSummaryError.response?.status === 404 ? (
        <>
          <div className='flex flex-col gap-4 rounded-xl border border-border bg-surface p-6'>
            <p className='text-text-muted'>
              No budget has been set for this month.
            </p>
            <div className='flex flex-wrap gap-3'>
              <button
                onClick={() => setShowCreateBudget(true)}
                className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
              >
                Create Budget
              </button>
              <button
                onClick={() => setShowCopyBudget(true)}
                className='rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary-soft'
              >
                Copy Existing Budget
              </button>
            </div>
          </div>
          {showCreateBudget && (
            <Modal label='Create monthly budget' onClose={handleCancelCreateBudget}>
              <CreateBudgetForm
                onSubmit={handleCreateBudget}
                errorMessage={errorMessage}
                totalBudget={totalBudget}
                onTotalBudgetChange={setTotalBudget}
                isPending={isCreatePending}
                onCancel={handleCancelCreateBudget}
              />
            </Modal>
          )}
          {showCopyBudget && (
            <Modal label='Copy monthly budget' onClose={handleCancelCopyBudget}>
              <CopyBudgetForm
                sourceMonth={sourceMonth}
                sourceBudget={sourceBudget}
                onCopy={handleCopyBudget}
                yearMonth={yearMonth}
                onSourceMonthChange={setSourceMonth}
                availableBudgets={availableBudgets}
                onCancel={handleCancelCopyBudget}
                isCopyPending={isCopyPending}
                currency={user?.currency ?? 'IDR'}
              />
            </Modal>
          )}
        </>
      ) : dashboardSummaryError ? (
        <p className='text-sm text-red-500'>Failed to load dashboard.</p>
      ) : (
        dashboardSummary && (
          <>
            {isOverAllocated && (
              <div className='flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4'>
                <AlertTriangle className='mt-0.5 h-5 w-5 shrink-0 text-amber-500' />
                <p className='text-sm text-text-primary'>
                  Your total allocations exceed your monthly budget. Please
                  adjust your allocations.
                </p>
              </div>
            )}
            {isOverSpent && (
              <div className='flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4'>
                <AlertTriangle className='mt-0.5 h-5 w-5 shrink-0 text-amber-500' />
                <p className='text-sm text-text-primary'>
                  Your total spending exceeds your monthly budget. You have
                  overspent your budget.
                </p>
              </div>
            )}
            <BudgetSummary
              dashboardSummary={dashboardSummary}
              onEditTotalBudget={handleShowEditTotalBudget}
              onAddCategory={handleShowCreateCategory}
              onEditCategory={handleShowEditCategoryName}
              onDeleteCategory={handleShowDeleteCategory}
              onEditCategoryAllocation={handleShowEditAllocation}
              onEditSavingsAllocation={handleShowEditSavingsAllocation}
              onAddExpense={handleShowAddExpense}
              currency={user?.currency ?? 'IDR'}
            />
            {categoryWithZeroAllocation && (
              <Modal
                label='Allocation required'
                onClose={handleCloseAllocationRequired}
              >
                <AllocationRequiredModal
                  categoryName={categoryWithZeroAllocation.categoryName}
                  onCancel={handleCloseAllocationRequired}
                  onSetAllocation={handleSetAllocation}
                  currency={user?.currency ?? 'IDR'}
                />
              </Modal>
            )}
            {showEditTotalBudget && currentBudget && (
              <Modal
                label='Edit total budget'
                onClose={handleCancelEditTotalBudget}
              >
                <EditTotalBudgetForm
                  onSubmit={handleEditTotalBudget}
                  editedTotalBudget={totalBudget}
                  originalTotalBudget={currentBudget.total_budget}
                  onTotalBudgetChange={setTotalBudget}
                  onCancel={handleCancelEditTotalBudget}
                  isEditPending={isEditPending}
                  errorMessage={errorMessage}
                />
              </Modal>
            )}
            {showEditAllocation && allocationToEdit && (
              <Modal
                label='Edit allocation'
                onClose={handleCancelEditAllocation}
              >
                <EditAllocationForm
                  onSubmit={handleEditAllocation}
                  onCancel={handleCancelEditAllocation}
                  editedAmount={allocationAmount}
                  originalAmount={String(allocationToEdit.amount)}
                  onEditAllocationChange={setAllocationAmount}
                  isPending={isEditAllocationPending}
                  allocationName={allocationToEdit.allocationName}
                  errorMessage={errorMessage}
                  totalBudget={dashboardSummary.totalBudget}
                  totalAllocated={dashboardSummary.totalAllocated}
                  currentAllocation={allocationToEdit.amount}
                  currency={user?.currency ?? 'IDR'}
                />
              </Modal>
            )}
            {showCreateCategory && (
              <Modal
                label='Create category'
                onClose={handleCancelCreateCategory}
              >
                <CreateCategoryForm
                  categoryName={categoryName}
                  onCategoryNameChange={setCategoryName}
                  onCancel={handleCancelCreateCategory}
                  onSubmit={handleCreateCategory}
                  isPending={isCreateCategoryPending}
                  errorMessage={errorMessage}
                />
              </Modal>
            )}
            {showEditCategoryName && categoryToEdit && (
              <Modal
                label='Edit category name'
                onClose={handleCancelEditCategoryName}
              >
                <EditCategoryNameForm
                  onSubmit={handleEditCategoryName}
                  originalName={categoryToEdit.categoryName}
                  editedName={editCategoryName}
                  onEditCategoryNameChange={setEditCategoryName}
                  onCancel={handleCancelEditCategoryName}
                  isPending={isEditCategoryPending}
                  errorMessage={errorMessage}
                />
              </Modal>
            )}
            {showDeleteConfirmation && categoryToDelete && (
              <Modal
                label='Delete category'
                onClose={handleCancelDeleteCategory}
              >
                <DeleteCategoryConfirmation
                  onConfirm={handleDeleteCategory}
                  categoryName={categoryToDelete.categoryName}
                  onCancel={handleCancelDeleteCategory}
                  isPending={isDeleteCategoryPending}
                  errorMessage={errorMessage}
                />
              </Modal>
            )}
            {showAddExpense && categoryToAddExpense && (
              <Modal label='Add expense' onClose={handleCancelAddExpense}>
                <AddExpenseForm
                  onSubmit={handleAddExpense}
                  yearMonth={yearMonth}
                  categoryName={categoryToAddExpense.categoryName}
                  amount={expenseAmount}
                  onAmountChange={(value) => {
                    setExpenseAmount(value);
                    setAmountError('');
                  }}
                  errorMessage={errorMessage}
                  amountError={amountError}
                  dateError={dateError}
                  isPending={isAddExpensePending}
                  onCancel={handleCancelAddExpense}
                  spendingDate={spendingDate}
                  onSpendingDateChange={(value) => {
                    setSpendingDate(value);
                    setDateError('');
                  }}
                  formattedMonth={formattedMonth}
                />
              </Modal>
            )}
            {expenseSuccessData && (
              <Modal
                label='Expense added'
                onClose={() => setExpenseSuccessData(null)}
              >
                <ExpenseSuccessModal
                  expense={expenseSuccessData.expense}
                  categoryName={expenseSuccessData.categoryName}
                  previousSpent={expenseSuccessData.previousSpent}
                  onOkay={() => setExpenseSuccessData(null)}
                  onUndo={handleUndoExpense}
                  isUndoPending={isDeleteExpensePending}
                  errorMessage={errorMessage}
                  currency={user?.currency ?? 'IDR'}
                />
              </Modal>
            )}
          </>
        )
      )}
    </div>
  );
};

export default DashboardPage;
