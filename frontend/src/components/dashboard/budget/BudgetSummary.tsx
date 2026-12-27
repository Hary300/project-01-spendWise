import { Pencil } from 'lucide-react';
import type { CategorySummary, DashboardSummary } from '../../../types/budget';
import CategoryList from '../category/CategoryList';
import { cn } from '../../../lib/utils';
import { formatCurrency } from '../../../utils/formatCurrency';

interface BudgetSummaryProps {
  dashboardSummary: DashboardSummary;
  onEditTotalBudget: () => void;
  onAddCategory: () => void;
  onEditCategory: (category: CategorySummary) => void;
  onDeleteCategory: (category: CategorySummary) => void;
  onEditCategoryAllocation: (category: CategorySummary) => void;
  onEditSavingsAllocation: () => void;
  onAddExpense: (category: CategorySummary) => void;
  currency: string;
}

const BudgetSummary = ({
  dashboardSummary,
  onEditTotalBudget,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onEditCategoryAllocation,
  onEditSavingsAllocation,
  onAddExpense,
  currency,
}: BudgetSummaryProps) => {
  return (
    <>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
        <div className='flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5'>
          <div className='flex items-center justify-between'>
            <p className='text-sm font-medium text-text-muted'>Total Budget</p>
            <button
              onClick={onEditTotalBudget}
              className='flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:opacity-70'
            >
              <Pencil size={14} />
              Edit
            </button>
          </div>
          <p className='text-xl font-semibold text-text-primary sm:text-2xl'>
            {formatCurrency(dashboardSummary.totalBudget, currency)}
          </p>
        </div>

        <div className='flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5'>
          <p className='text-sm font-medium text-text-muted'>Total Allocated</p>
          <p className='text-xl font-semibold text-text-primary sm:text-2xl'>
            {formatCurrency(dashboardSummary.totalAllocated, currency)}
          </p>
        </div>

        <div className='flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5'>
          <p className='text-sm font-medium text-text-muted'>Total Spent</p>
          <p className='text-xl font-semibold text-text-primary sm:text-2xl'>
            {formatCurrency(dashboardSummary.totalSpent, currency)}
          </p>
        </div>

        <div className='flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5'>
          <div className='flex items-center justify-between'>
            <p className='text-sm font-medium text-text-muted'>
              Monthly Savings
            </p>
            <button
              onClick={onEditSavingsAllocation}
              className='flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:opacity-70'
            >
              <Pencil size={14} />
              Edit
            </button>
          </div>
          <p className='text-xl font-semibold text-green-600 sm:text-2xl'>
            {formatCurrency(dashboardSummary.plannedSavings, currency)}
          </p>
        </div>
      </div>

      <div className='flex flex-col gap-3 rounded-xl border border-border bg-surface p-6'>
        <p className='text-sm font-medium text-text-muted'>Remaining Budget</p>
        <p
          className={cn(
            'text-2xl font-bold sm:text-3xl',
            dashboardSummary.remainingBudget < 0
              ? 'text-red-500'
              : 'text-text-primary'
          )}
        >
          {formatCurrency(dashboardSummary.remainingBudget, currency)}
        </p>
      </div>

      <CategoryList
        categories={dashboardSummary.categorySummaries}
        onAddCategory={onAddCategory}
        onEditCategory={onEditCategory}
        onDeleteCategory={onDeleteCategory}
        onEditAllocation={onEditCategoryAllocation}
        onAddExpense={onAddExpense}
        currency={currency}
      />
    </>
  );
};

export default BudgetSummary;
