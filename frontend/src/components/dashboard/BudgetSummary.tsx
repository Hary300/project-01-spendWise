import type { DashboardSummary } from '../../types/budget';
import CategoryList from './CategoryList';

interface BudgetSummaryProps {
  dashboardSummary: DashboardSummary;
}

const BudgetSummary = ({ dashboardSummary }: BudgetSummaryProps) => {
  return (
    <>
      <p>
        Total Budget: <span>{dashboardSummary.totalBudget}</span>
      </p>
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
        Remaining Budget: <span>{dashboardSummary.remainingBudget}</span>
      </p>

      <CategoryList categories={dashboardSummary.categorySummaries} />
    </>
  );
};

export default BudgetSummary;
