export interface AddExpense {
  id: number;
  monthly_budget_id: number;
  amount: string;
  spending_date: string;
  created_at: string;
}

export interface AddExpenseResponse {
  message: string;
  addedSpending: AddExpense;
}

export interface DeletedExpense {
  id: number;
  amount: string;
}

export interface DeleteExpenseResponse {
  message: string;
  deletedSpending: DeletedExpense;
}
