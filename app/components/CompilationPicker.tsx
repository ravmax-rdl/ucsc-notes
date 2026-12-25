import type { CompilationWithPdfs } from "../data/catalog";

export type CompilationSelection = {
  compilations: CompilationWithPdfs[];
  active: CompilationWithPdfs;
  onSelect: (id: string) => void;
};

export function CompilationPicker({
  compilations,
  active,
  onSelect,
}: CompilationSelection) {
  return (
    <div
      role="group"
      aria-label="Choose a semester"
      className="mt-8 flex flex-wrap gap-2"
    >
      {compilations.map((compilation) => {
        const selected = compilation.id === active.id;
        return (
          <button
            key={compilation.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(compilation.id)}
            className={`min-h-10 rounded-sm border px-3 py-2 font-mono text-[12px] transition-colors duration-200 ${selected
                ? "border-cf-primary bg-cf-primary text-cf-on-primary"
                : "border-cf-border bg-cf-surface text-cf-text-muted hover:border-cf-primary hover:text-cf-text"
              }`}
          >
            {compilation.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
