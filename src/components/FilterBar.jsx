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
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              active
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
