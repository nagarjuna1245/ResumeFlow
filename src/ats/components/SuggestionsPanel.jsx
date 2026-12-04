import { Lightbulb, ArrowUpRight } from 'lucide-react';

export default function SuggestionsPanel({ issues, onNavigateSection }) {
  const topSuggestions = issues.slice(0, 5);

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-3">
      <div className="flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-primary" />
        <h3 className="font-display font-semibold text-base text-ink">
          Top Actionable Improvements
        </h3>
      </div>

      {topSuggestions.length === 0 ? (
        <p className="text-xs text-ink-muted">
          Your resume covers all core ATS checks cleanly. Fine-tune keywords against a target job description for role-specific tailoring.
        </p>
      ) : (
        <div className="space-y-2.5">
          {topSuggestions.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-bg/70 border border-border/80 flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-ink">{item.title}</div>
                <p className="text-xs text-ink-muted mt-0.5">{item.solution}</p>
              </div>
              {onNavigateSection && item.targetSectionId && (
                <button
                  type="button"
                  onClick={() => onNavigateSection(item.targetSectionId)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-ink hover:border-ink/40 shrink-0 cursor-pointer"
                >
                  <span>Go</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

