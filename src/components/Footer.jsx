export function Footer() {
  return (
    <footer className="mt-8 flex flex-col justify-between gap-2 border-t p-4 text-xs text-zinc-500 sm:flex-row dark:border-zinc-800">
      <span>Seg a Sex: 08h às 22h</span>
      <div className="flex gap-4">
        <a href="#" className="hover:underline">Catálogo</a>
        <a href="#" className="hover:underline">Contato</a>
      </div>
    </footer>
  );
}
