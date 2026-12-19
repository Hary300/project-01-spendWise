export interface EditedAllocation {
  id: number;
  monthly_budget_id: number;
  category_id: number | null;
  allocation_type: string;
  amount: string;
  category_name: string | null;
}

export interface EditAllocationResponse {
  message: string;
  editedAllocation: EditedAllocation;
}

export interface EditedSpentAllocation {
  id: number;
  monthly_budget_id: number;
  allocation_type: 'category';
  amount: string;
  total_spent: string;
  category_name: string;
}

export interface EditSpentAllocationResponse {
  message: string;
  editedSpentAllocation: EditedSpentAllocation;
}
