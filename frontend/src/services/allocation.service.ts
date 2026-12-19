import api from '../api/axiosInstance';
import type {
  EditAllocationResponse,
  EditSpentAllocationResponse,
} from '../types/allocation';

export interface EditAllocationParams {
  monthlyBudgetId: number;
  allocationId: number;
}

export interface EditAllocationBody {
  amount: number;
}

export const editAllocation = async (
  params: EditAllocationParams,
  body: EditAllocationBody
): Promise<EditAllocationResponse> => {
  const response = await api.patch<EditAllocationResponse>(
    `/allocations/${params.monthlyBudgetId}/${params.allocationId}`,
    body
  );

  return response.data;
};

export type EditSpentAllocationParams = EditAllocationParams;
export interface EditSpentAllocationBody {
  totalSpent: number;
}

export const editSpentAllocation = async (
  params: EditSpentAllocationParams,
  body: EditSpentAllocationBody
): Promise<EditSpentAllocationResponse> => {
  const response = await api.patch<EditSpentAllocationResponse>(
    `/allocations/${params.monthlyBudgetId}/${params.allocationId}/spending`,
    body
  );
  return response.data;
};
