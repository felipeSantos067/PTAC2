export function FilterBar({ genres, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const active = selected === genre;
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(genre)}
            className={`rounded border px-3 py-1 text-sm focus:ring-2 ${
              active
                ? "bg-blue-600 text-white"
                : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
