import { Button } from "@/components/ui/button";

export function LoanPanel({ loans, onReturn }) {
  return (
    <div className="rounded border border-neutral-300 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-900">
      <h2 className="mb-2 border-b border-neutral-200 pb-1.5 font-bold dark:border-neutral-800">
        Livros Pegos
      </h2>
      {loans.length === 0 ? (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Nenhum livro emprestado ainda.</p>
      ) : (
        <ul className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {loans.map((book) => (
            <li key={book.id} className="flex items-center justify-between gap-2 py-2 text-sm">
              <span className="truncate">{book.title}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReturn(book)}
                className="shrink-0 cursor-pointer hover:text-red-600"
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
