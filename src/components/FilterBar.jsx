export function FilterBar({ genres, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {genres.map((genre) => {
        const active = selected === genre;
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(genre)}
            className={`cursor-pointer rounded border px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              active
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
