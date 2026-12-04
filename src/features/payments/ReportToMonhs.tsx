'use client'

import { useMemo, useState } from 'react';
import { useEntriesStore } from "@/entities/entries/model/model"
import { usePaymentsStore } from "@/entities/payments/model/store"

import { groupDataByMonth, groupPaymentsByMonth } from "@/shared/utils/groupByMonth";
import { StatCard } from '@/shared/ui/ui';
import { Clock3, Wallet } from 'lucide-react';


export default function ReportToMonths() {
    const [selectedMonth, setSelectedMonth] = useState('');

    const {data: payments } = usePaymentsStore()
    const { data: entries  } = useEntriesStore();
    
    const groupedData = groupDataByMonth(entries);
    const groupedPayments = groupPaymentsByMonth(payments);

    // Об'єднуємо місяці із заробітку та виплат
const months = useMemo(() => {
  const keys = new Set([
    ...Object.keys(groupedData),
    ...Object.keys(groupedPayments),
  ]);

  return Array.from(keys)
    .sort((a, b) => b.localeCompare(a))
    .map((key) => {
      const date =
        groupedData[key]?.date ??
        groupedPayments[key]?.date;

      return {
        key,
        label: date.toLocaleDateString('uk-UA', {
          month: 'long',
          year: 'numeric',
        }),
      };
    });
}, [groupedData, groupedPayments]);

// Якщо місяць ще не вибраний або його вже немає,
// беремо найновіший доступний
const activeMonth = months.some(
  (month) => month.key === selectedMonth
)
  ? selectedMonth
  : months[0]?.key ?? '';

// Зароблено за вибраний місяць
const entriesTotal = groupedData[activeMonth]?.total ?? 0;

// Виплачено за вибраний місяць
const total = groupedPayments[activeMonth]?.total ?? 0;

// Залишок до виплати
const reportTotal = entriesTotal - total;
    

    
    return (
        <>
      {/* Перемикач місяців */}
{months.length > 0 && (
  <div className="
    mb-5
    grid grid-flow-col auto-cols-max gap-2
    overflow-x-auto pb-2
    md:grid-flow-row md:grid-cols-3 md:overflow-visible
    lg:grid-cols-4
    xl:grid-cols-6
  ">
    {months.map((month) => (
      <button
        key={month.key}
        type="button"
        onClick={() => setSelectedMonth(month.key)}
        aria-pressed={activeMonth === month.key}
        className={`
          min-w-max rounded-xl px-3 py-2 text-xs font-semibold
          transition-all duration-200
          md:w-full md:min-w-0 md:px-2 md:text-sm
          xl:px-3
          ${
            activeMonth === month.key
              ? 'bg-slate-900 text-white shadow-sm'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
          }
        `}
      >
        {month.label}
      </button>
    ))}
  </div>
)}
            
            {months.length > 0 ? (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <StatCard
      title="Зароблено"
      value={`${entriesTotal.toLocaleString('uk-UA')} ₴`}
      note="Сума заробленого за місяць"
      tone="green"
      icon={<Wallet size={20} />}
    />

    <StatCard
      title="Виплачено"
      value={`${total.toLocaleString('uk-UA')} ₴`}
      note="Сума внесених виплат"
      tone="blue"
      icon={<Wallet size={20} />}
    />

    <StatCard
      title="Залишок до виплати"
      value={`${reportTotal.toLocaleString('uk-UA')} ₴`}
      note="Зароблено мінус виплачено"
      tone="orange"
      icon={<Clock3 size={20} />}
    />
  </div>
) : (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 text-sm text-slate-500">
    Поки що немає даних для формування звіту.
  </div>
)}
        </> 
    )

}