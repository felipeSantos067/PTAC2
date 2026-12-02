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
    eventBus.emit(`Consultou "${title}": ${res}`);
  }

  return (
    <div className="group flex flex-col justify-between rounded border border-neutral-300 bg-white p-3.5 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900">
      <div>
        <div className="mb-3 flex h-24 items-center justify-center rounded border border-neutral-200 bg-neutral-100 transition-transform group-hover:scale-105 dark:border-neutral-800 dark:bg-neutral-800">
          <span className="text-xs font-bold uppercase text-neutral-600 dark:text-neutral-300">
            {genre}
          </span>
        </div>

        <div className="mb-1 flex items-center justify-between text-xs">
          <span className={available ? "font-semibold text-emerald-600 dark:text-emerald-400" : "font-semibold text-red-600 dark:text-red-400"}>
            {available ? "Disponível" : "Indisponível"}
          </span>
          <span className="text-neutral-500">{pages} págs.</span>
        </div>

        <h3 className="font-bold text-neutral-900 dark:text-neutral-100">{title}</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{author}</p>

        {status && (
          <p className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
            {status}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <Button
          disabled={!available || loaned}
          onClick={() => onLoan(book)}
          className="w-full cursor-pointer bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500"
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
          {loading ? "Consultando..." : "Ver se tem na estante"}
        </Button>
      </div>
    </div>
  );
}
