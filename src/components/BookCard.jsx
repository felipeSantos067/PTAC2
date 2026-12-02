import { useState } from "react";
import { Button } from "@/components/ui/button";
import { checkAvailability, eventBus } from "@/lib/eventBus";

export function BookCard({ book, loaned, onLoan }) {
  const { title, author, genre, pages, available } = book;
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCheck() {
    setLoading(true);
    const res = await checkAvailability(book);
    setStatus(res);
    setLoading(false);
    eventBus.emit(`Consulta "${title}": ${res}`);
  }

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-50 to-slate-100 transition-transform group-hover:scale-[1.03] dark:from-indigo-950 dark:to-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            {genre}
          </span>
        </div>

        <div className="mb-1.5 flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              available
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
            }`}
          >
            {available ? "Disponível" : "Indisponível"}
          </span>
          <span className="text-xs text-slate-400">{pages} págs.</span>
        </div>

        <h3 className="font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{author}</p>

        {status && (
          <p className="mt-2 rounded bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {status}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Button
          disabled={!available || loaned}
          onClick={() => onLoan(book)}
          className="w-full cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {!available ? "Indisponível" : loaned ? "Emprestado" : "Emprestar"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={loading}
          onClick={handleCheck}
          className="w-full cursor-pointer text-xs"
        >
          {loading ? "Consultando..." : "Verificar disponibilidade"}
        </Button>
      </div>
    </div>
  );
}
