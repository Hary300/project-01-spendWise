import { useQuery } from '@tanstack/react-query';
import { getAllBudgets } from '../../services/budget.service';

export const useAllBudgets = () => {
  return useQuery({
    queryFn: getAllBudgets,
    queryKey: ['budgets'],
  });
};
