import { Button } from "@/components/ui/button";

export function Header({ count, dark, onToggleDark }) {
  return (
    <header className="border-b-2 border-emerald-600 bg-white px-4 py-3 dark:border-emerald-500 dark:bg-neutral-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
            Biblioteca Digital
          </h1>
          <span className="hidden text-xs text-neutral-500 sm:inline dark:text-neutral-400">
            Trabalho de PTAC2 — Acervo da Escola
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-sm font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {`Empréstimos (${count})`}
          </span>
          <Button variant="outline" size="sm" onClick={onToggleDark} className="cursor-pointer focus:ring-2">
            {dark ? "Modo Claro" : "Modo Escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}
