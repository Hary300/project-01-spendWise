import { useMutation } from '@tanstack/react-query';
import {
  editUsername,
  type EditUsernameBody,
} from '../../services/auth.service';

export const useEditUsername = () => {
  return useMutation({
    mutationFn: (body: EditUsernameBody) => editUsername(body),
  });
};
