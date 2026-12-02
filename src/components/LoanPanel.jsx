import { Button } from "@/components/ui/button";

export function LoanPanel({ loans, onReturn }) {
  return (
    <div className="rounded-lg border p-4 dark:border-zinc-800">
      <h2 className="mb-2 font-bold">Empréstimos Ativos</h2>
      {loans.length === 0 ? (
        <p className="text-sm text-zinc-500">Nenhum empréstimo.</p>
      ) : (
        <ul className="space-y-2">
          {loans.map((book) => (
            <li key={book.id} className="flex items-center justify-between text-sm">
              <span>{book.title}</span>
              <Button variant="outline" size="sm" onClick={() => onReturn(book)}>
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
