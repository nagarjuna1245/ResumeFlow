import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function CategoryBreakdown({ categories }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-base text-ink">
          Score Breakdown
        </h3>
        <span className="text-xs font-mono text-ink-muted">100 pts total</span>
      </div>

      <div className="divide-y divide-border/70">
        {categories.map((cat) => {
          const pct = cat.maxPoints > 0 ? Math.round((cat.earnedPoints / cat.maxPoints) * 100) : 0;
          const isExpanded = expandedId === cat.id;
          const hasDeductions = cat.deductions && cat.deductions.length > 0;

          let barColor = 'bg-emerald-600';
          if (pct < 55) barColor = 'bg-rose-600';
          else if (pct < 80) barColor = 'bg-amber-500';

          return (
            <div key={cat.id} className="py-3 first:pt-1 last:pb-1">
              <button
                type="button"
                onClick={() => hasDeductions && setExpandedId(isExpanded ? null : cat.id)}
                className={`w-full text-left ${hasDeductions ? 'cursor-pointer' : 'cursor-default'}`}
                aria-expanded={hasDeductions ? isExpanded : undefined}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold text-ink">{cat.label}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                      {cat.earnedPoints} / {cat.maxPoints}
                    </span>
                    {hasDeductions && (
                      <ChevronDown
                        className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-bg overflow-hidden border border-border/60">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>

              {isExpanded && hasDeductions && (
                <ul className="mt-2.5 space-y-1.5 pl-3 border-l-2 border-border text-xs text-ink-muted">
                  {cat.deductions.map((d, i) => (
                    <li key={i} className="flex items-start justify-between gap-2">
                      <span>{d.reason}</span>
                      <span className="font-mono text-rose-600 font-semibold shrink-0">
                        -{d.points}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

