import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../../services/auth.service';
import { getToken } from '../../services/token.service';

export const useCurrentUser = () => {
  return useQuery({
    queryFn: getCurrentUser,
    queryKey: ['currentUser'],
    enabled: !!getToken(),
  });
};
