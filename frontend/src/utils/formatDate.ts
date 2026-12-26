const dateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'long',
  day: '2-digit',
});

export const formatDate = (value: string): string => {
  const date = new Date(value);
  return dateFormatter.format(date);
};
