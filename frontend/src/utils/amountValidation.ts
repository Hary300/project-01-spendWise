export const getAmountError = (
  value: string,
  requiredMessage: string,
  invalidMessage: string
): string | null => {
  if (value.trim() === '') {
    return requiredMessage;
  }

  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return invalidMessage;
  }

  if (amount < 0) {
    return 'Amount cannot be negative.';
  }

  return null;
};
