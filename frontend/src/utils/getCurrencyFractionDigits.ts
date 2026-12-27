export const getCurrencyFractionDigits = (currency: string): number => {
  return (
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 0
  );
};
