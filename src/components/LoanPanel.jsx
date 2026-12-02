import { Button } from "@/components/ui/button";

export function LoanPanel({ loans, onReturn }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-2 font-bold text-slate-900 dark:text-slate-100">Empréstimos Ativos</h2>
      {loans.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Nenhum empréstimo ativo.</p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {loans.map((book) => (
            <li key={book.id} className="flex items-center justify-between gap-2 py-2 text-sm">
              <span className="truncate font-medium">{book.title}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReturn(book)}
                className="shrink-0 cursor-pointer hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950"
              >
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
