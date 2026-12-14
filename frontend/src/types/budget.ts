export interface CategorySummary {
  categoryName: string;
  amount: number;
  categorySpent: number;
  remaining: number;
}

export interface DashboardSummary {
  message: string;
  totalBudget: number;
  totalAllocated: number;
  totalSpent: number;
  plannedSavings: number;
  remainingBudget: number;
  categorySummaries: CategorySummary[];
}

export interface NewMonthlyBudget {
  id: number;
  month: string;
  total_budget: string;
}

export interface CreateBudgetResponse {
  message: string;
  newMonthlyBudget: NewMonthlyBudget;
}

export interface CopyMonthlyBudget {
  id: number;
  user_id: number;
  month: string;
  total_budger: string;
}

export interface CopyBudgetResponse {
  message: string;
  copiedMonthlyBudget: CopyMonthlyBudget;
}

export type BudgetItem = NewMonthlyBudget;

export interface AllBudgetsResponse {
  message: string;
  allBudgets: BudgetItem[];
}
