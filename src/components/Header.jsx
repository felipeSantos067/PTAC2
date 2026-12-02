import { Button } from "@/components/ui/button";

export function Header({ count, dark, onToggleDark }) {
  return (
    <header className="border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            Biblioteca Digital
          </h1>
          <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
            Acervo acadêmico e empréstimo online
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {`Empréstimos (${count})`}
          </span>
          <Button variant="outline" size="sm" onClick={onToggleDark} className="focus:ring-2">
            {dark ? "Tema Claro" : "Tema Escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}
