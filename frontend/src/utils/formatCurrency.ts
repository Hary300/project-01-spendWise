export const formatCurrency = (amount: number, currency: string): string => {
  const currencyFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
  });

  return currencyFormatter.format(amount);
};
