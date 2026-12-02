export function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white px-4 py-5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row">
        <span>Atendimento: Seg a Sex, 08h às 22h</span>
        <div className="flex gap-4 font-medium">
          <a href="#" className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400">
            Catálogo
          </a>
          <a href="#" className="hover:text-indigo-600 hover:underline dark:hover:text-indigo-400">
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}
