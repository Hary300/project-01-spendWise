import type { CategorySummary, DashboardSummary } from '../../types/budget';
import CategoryList from './CategoryList';

interface BudgetSummaryProps {
  dashboardSummary: DashboardSummary;
  onEditTotalBudget: () => void;
  onAddCategory: () => void;
  onEditCategory: (category: CategorySummary) => void;
  onDeleteCategory: (category: CategorySummary) => void;
}

const BudgetSummary = ({
  dashboardSummary,
  onEditTotalBudget,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}: BudgetSummaryProps) => {
  return (
    <>
      <div>
        <p>
          Total Budget: <span>{dashboardSummary.totalBudget}</span>
        </p>
        <button onClick={onEditTotalBudget} className='bg-red-300'>
          Edit
        </button>
      </div>
      <p>
        Total Allocated: <span>{dashboardSummary.totalAllocated}</span>
      </p>
      <p>
        Total Spent: <span>{dashboardSummary.totalSpent}</span>
      </p>
      <p>
        Planned Savings: <span>{dashboardSummary.plannedSavings}</span>
      </p>
      <p>
        Remaining Budget:{' '}
        <span
          className={dashboardSummary.remainingBudget < 0 ? 'text-red-500' : ''}
        >
          {dashboardSummary.remainingBudget}
        </span>
      </p>

      <CategoryList
        categories={dashboardSummary.categorySummaries}
        onAddCategory={onAddCategory}
        onEditCategory={onEditCategory}
        onDeleteCategory={onDeleteCategory}
      />
    </>
  );
};

export default BudgetSummary;
