import { noteColors } from "../utils/noteColors";

export default function ColorFilter({
  selectedColor,
  onColorChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">

      <button
        type="button"
        onClick={() => onColorChange("all")}
        aria-pressed={selectedColor === "all"}
        className={`rounded-full px-4 py-2 text-sm font-medium ${
          selectedColor === "all"
            ? "bg-slate-900 text-white"
            : "bg-slate-200 text-slate-700"
        }`}
      >
        All
      </button>

      {noteColors.map((color) => (
        <button
          key={color.id}
          type="button"
          onClick={() => onColorChange(color.id)}
          aria-pressed={selectedColor === color.id}
          className={`rounded-full border px-3 py-2 text-sm ${color.background} ${color.border} ${
            selectedColor === color.id
              ? "ring-2 ring-slate-700 ring-offset-2"
              : ""
          }`}
        >
          {color.name}
        </button>
      ))}

    </div>
  );
}