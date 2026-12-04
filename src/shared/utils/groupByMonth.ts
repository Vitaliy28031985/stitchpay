// Спільні типи
type DateValue = string | Date | null | undefined;
type NumberValue = number | string | null | undefined;

// Структура згрупованих даних
export type MonthGroup<T> = {
  date: Date;
  items: T[];
  total: number;
};

// Перетворення дати
function parseDate(value: DateValue): Date | null {
  if (!value) return null;

  // Дату YYYY-MM-DD інтерпретуємо як локальну дату
  const date =
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(`${value}T00:00:00`)
      : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

// Загальна внутрішня функція групування
function groupByMonth<T>(
  data: readonly T[],
  getDate: (item: T) => DateValue,
  getValue: (item: T) => NumberValue
): Record<string, MonthGroup<T>> {
  const validItems = data
    .map((item) => ({
      item,
      date: parseDate(getDate(item)),
    }))
    .filter(
      (entry): entry is { item: T; date: Date } => entry.date !== null
    )
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return validItems.reduce((groups, { item, date }) => {
    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    if (!groups[key]) {
      groups[key] = {
        date,
        items: [],
        total: 0,
      };
    }

    groups[key].items.push(item);

    const value = Number(getValue(item));

    groups[key].total += Number.isFinite(value) ? value : 0;

    return groups;
  }, {} as Record<string, MonthGroup<T>>);
}

// Групування платежів за місяцями
export function groupPaymentsByMonth<
  T extends {
    date: DateValue;
    amount: NumberValue;
  }
>(payments: readonly T[]): Record<string, MonthGroup<T>> {
  return groupByMonth(
    payments,
    (payment) => payment.date,
    (payment) => payment.amount
  );
}

// Групування звичайних записів за місяцями
export function groupDataByMonth<
  T extends {
    date: DateValue;
    result: NumberValue;
  }
>(data: readonly T[]): Record<string, MonthGroup<T>> {
  return groupByMonth(
    data,
    (item) => item.date,
    (item) => item.result
  );
}