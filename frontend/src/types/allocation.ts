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
