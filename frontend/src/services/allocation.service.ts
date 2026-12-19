import api from '../api/axiosInstance';
import type { EditAllocationResponse } from '../types/allocation';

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
