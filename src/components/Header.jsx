import { Button } from "@/components/ui/button";

export function Header({ count, dark, onToggleDark }) {
  return (
    <header className="flex items-center justify-between border-b p-4 dark:border-zinc-800">
      <div>
        <h1 className="text-lg font-bold">Biblioteca Digital</h1>
        <span className="hidden text-xs text-zinc-500 sm:inline">Acervo acadêmico</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-medium">{`Empréstimos (${count})`}</span>
        <Button variant="outline" size="sm" onClick={onToggleDark} className="focus:ring-2">
          {dark ? "Claro" : "Escuro"}
        </Button>
      </div>
    </header>
  );
}
