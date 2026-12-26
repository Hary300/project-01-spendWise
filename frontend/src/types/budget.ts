export interface CategorySummary {
  id: number;
  allocationId: number;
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
  savingsAllocationId: number;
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

export interface CopyMonthlyBudget extends NewMonthlyBudget {
  user_id: number;
}

export interface CopyBudgetResponse {
  message: string;
  copiedMonthlyBudget: CopyMonthlyBudget;
}

export type BudgetItem = NewMonthlyBudget;

export interface AllBudgetsResponse {
  message: string;
  allBudgets: BudgetItem[];
  totalSavings: number;
}

export interface EditBudget extends NewMonthlyBudget {
  updated_at: string;
}

export interface EditBudgetResponse {
  message: string;
  updatedBudget: EditBudget;
}
