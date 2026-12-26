import { useMutation } from '@tanstack/react-query';
import {
  editCurrency,
  type EditCurrencyBody,
} from './../../services/auth.service';

export const useEditCurrency = () => {
  return useMutation({
    mutationFn: (body: EditCurrencyBody) => editCurrency(body),
  });
};
