import { useQuery } from '@tanstack/react-query';
import {
  getSummary,
  type GetSummaryParams,
} from '../../services/budget.service';

export const useSummary = ({ month }: GetSummaryParams) => {
  return useQuery({
    queryFn: () => getSummary({ month }),
    queryKey: ['summary', month],
  });
};
