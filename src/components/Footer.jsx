export function Footer() {
  return (
    <footer className="mt-10 border-t border-neutral-300 bg-white px-4 py-4 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 sm:flex-row">
        <span>Horário de funcionamento: Seg a Sex, das 07h30 às 22h</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-emerald-600 hover:underline">Catálogo</a>
          <a href="#" className="hover:text-emerald-600 hover:underline">Contato</a>
        </div>
      </div>
    </footer>
  );
}
