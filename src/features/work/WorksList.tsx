'use client'

import { useEntriesStore } from "@/entities/entries/model/model"
import { formatDate } from "@/shared/utils/formatDate";
import { Trash2 } from "lucide-react";

export default function WorksList() {

  const { data, total, deleteFunctionEntry } = useEntriesStore();

  const groupedData = [...data]
  .sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )
  .reduce((groups, item) => {
    const date = new Date(item.date);

    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (!groups[key]) {
      groups[key] = {
        date,
        items: [],
        total: 0,
      };
    }

    groups[key].items.push(item);
    groups[key].total += Number(item.result) || 0;

    return groups;
  }, {} as Record<string, {
    date: Date;
    items: typeof data;
    total: number;
  }>);
  
  
    return (
    <section className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4 md:p-5">
        <div>
          <h2 className="font-bold">Записи разом</h2>
         </div>
        <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right">
          <b className="text-xl text-emerald-700">{total} ₴</b>
        </div>
      </div>
     {/* <div className="divide-y divide-slate-100">
      {data.map((x) => (
       <div key={x.id} className="flex items-center gap-3 p-4">
           <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{x.name}</p>

        <p className="text-xs text-slate-500">
          {x.qty} шт. × {x.price} ₴
        </p>
        
          <p className="text-xs text-slate-500">
          {x.model ?? ''}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          {formatDate(x.date)}
        </p>
      </div>

      <b className="whitespace-nowrap text-sm">
        {x.result.toLocaleString("uk-UA")} ₴
      </b>

      <button
        onClick={async () => {
          deleteFunctionEntry(x.id);
        }}
        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
        aria-label="Видалити запис"
      >
        <Trash2 size={16} />
      </button>
      </div>
     ))}
     </div> */}
        
        <div>
  {Object.entries(groupedData).map(([key, group]) => (
    <div key={key}>

      {/* Назва місяця */}
      <div className="bg-slate-100 px-4 py-2 font-bold text-sm">
        {group.date.toLocaleDateString("uk-UA", {
          month: "long",
          year: "numeric",
        })}
      </div>

      {/* Записи місяця */}
      {group.items.map((x) => (
        <div key={x.id} className="flex items-center gap-3 p-4">

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{x.name}</p>

            <p className="text-xs text-slate-500">
              {x.qty} шт. × {x.price} ₴
            </p>

            <p className="text-xs text-slate-500">
              {x.model ?? ""}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {formatDate(x.date)}
            </p>
          </div>

          <b className="whitespace-nowrap text-sm">
            {x.result.toLocaleString("uk-UA")} ₴
          </b>

          <button
            onClick={() => deleteFunctionEntry(x.id)}
            className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
            aria-label="Видалити запис"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      {/* Підсумок місяця */}
      <div className="flex justify-between items-center border-t-2 border-slate-800 px-4 py-3 bg-slate-50">
        <b className="text-sm">
          Разом за місяць:
        </b>

        <b className="text-sm">
          {group.total.toLocaleString("uk-UA")} ₴
        </b>
      </div>

    </div>
  ))}
</div>
    </section>
    )
}