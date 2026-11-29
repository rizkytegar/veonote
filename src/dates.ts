const localDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' });

export function dateInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDate(date: Date) {
  return localDate.format(date);
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function startOfWeek(date: Date) {
  const result = addDays(date, -((date.getDay() + 6) % 7));
  result.setHours(0, 0, 0, 0);
  return result;
}
