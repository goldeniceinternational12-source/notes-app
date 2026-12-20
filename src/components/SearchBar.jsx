import { Search, X } from "lucide-react";

export default function SearchBar({
  search,
  onSearchChange,
}) {
  return (
    <div className="relative">

      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="search"
        aria-label="Search notes"
        placeholder="Search notes..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-10"
      />

      {search && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-500"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
}