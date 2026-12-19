export interface NewCategory {
  id: number;
  monthly_budget_id: number;
  name: string;
}

export interface CreateCategoryResponse {
  message: string;
  newCategory: NewCategory;
}

export interface EditedCategory extends NewCategory {
  updated_at: string;
}

export interface EditCategoryResponse {
  message: string;
  editedCategory: EditedCategory;
}
