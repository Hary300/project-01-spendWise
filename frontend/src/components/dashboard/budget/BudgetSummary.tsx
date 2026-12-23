import type { CategorySummary, DashboardSummary } from '../../../types/budget';
import CategoryList from '../category/CategoryList';

interface BudgetSummaryProps {
  dashboardSummary: DashboardSummary;
  onEditTotalBudget: () => void;
  onAddCategory: () => void;
  onEditCategory: (category: CategorySummary) => void;
  onDeleteCategory: (category: CategorySummary) => void;
  onEditCategoryAllocation: (category: CategorySummary) => void;
  onEditSavingsAllocation: () => void;
  onEditSpent: (category: CategorySummary) => void;
}

const BudgetSummary = ({
  dashboardSummary,
  onEditTotalBudget,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onEditCategoryAllocation,
  onEditSavingsAllocation,
  onEditSpent,
}: BudgetSummaryProps) => {
  return (
    <>
      <div>
        <p>
          Total Budget: <span>{dashboardSummary.totalBudget}</span>
        </p>
        <button onClick={onEditTotalBudget} className='bg-blue-500'>
          Edit
        </button>
      </div>
      <p>
        Total Allocated: <span>{dashboardSummary.totalAllocated}</span>
      </p>
      <p>
        Total Spent: <span>{dashboardSummary.totalSpent}</span>
      </p>
      <div>
        <p>
          Planned Savings: <span>{dashboardSummary.plannedSavings}</span>
        </p>
        <button className='bg-blue-500' onClick={onEditSavingsAllocation}>
          Edit Savings
        </button>
      </div>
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
        onEditAllocation={onEditCategoryAllocation}
        onEditSpent={onEditSpent}
      />
    </>
  );
};

export default BudgetSummary;
