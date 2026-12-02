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
    <div className="group rounded-lg border p-4 transition hover:shadow-md dark:border-zinc-800">
      <div className="mb-3 flex h-24 items-center justify-center rounded bg-zinc-100 transition group-hover:scale-105 dark:bg-zinc-800">
        <span className="text-xs font-semibold uppercase">{genre}</span>
      </div>

      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-zinc-500">{author} • {pages} págs.</p>

      {status && <p className="mt-2 text-xs text-blue-600 dark:text-blue-400">{status}</p>}

      <div className="mt-4 flex flex-col gap-2">
        <Button
          disabled={!available || loaned}
          onClick={() => onLoan(book)}
          className="w-full focus:ring-2"
        >
          {!available ? "Indisponível" : loaned ? "Emprestado" : "Emprestar"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={loading}
          onClick={handleCheck}
          className="w-full"
        >
          {loading ? "Consultando..." : "Verificar disponibilidade"}
        </Button>
      </div>
    </div>
  );
}
