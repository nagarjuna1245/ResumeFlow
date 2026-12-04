import { useState } from 'react';
import { AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';
import { SEVERITY } from '../config/scoringRules';

export default function IssueList({ issues, onNavigateSection }) {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL' ? issues : issues.filter((i) => i.severity === filter);

  const badgeStyle = {
    [SEVERITY.CRITICAL]: {
      pill: 'bg-rose-50 text-rose-700 border-rose-200',
      Icon: AlertCircle,
    },
    [SEVERITY.WARNING]: {
      pill: 'bg-amber-50 text-amber-700 border-amber-200',
      Icon: AlertTriangle,
    },
    [SEVERITY.SUGGESTION]: {
      pill: 'bg-bg text-ink-muted border-border',
      Icon: Info,
    },
  };

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="font-display font-semibold text-base text-ink">
          Issues &amp; Diagnostics ({issues.length})
        </h3>

        <div className="flex items-center gap-1.5 flex-wrap">
          {['ALL', SEVERITY.CRITICAL, SEVERITY.WARNING, SEVERITY.SUGGESTION].map((sev) => (
            <button
              key={sev}
              type="button"
              onClick={() => setFilter(sev)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                filter === sev
                  ? 'bg-ink text-white'
                  : 'bg-bg text-ink-muted border border-border hover:text-ink'
              }`}
            >
              {sev === 'ALL' ? 'All' : sev.charAt(0) + sev.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-6 rounded-xl bg-emerald-50/70 border border-emerald-200 text-center">
          <p className="text-sm font-semibold text-emerald-800">
            No issues in this category
          </p>
          <p className="text-xs text-emerald-700 mt-1">
            Everything checked here looks solid.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((issue) => {
            const style = badgeStyle[issue.severity] || badgeStyle[SEVERITY.SUGGESTION];
            const Icon = style.Icon;

            return (
              <div
                key={issue.id}
                className="p-4 rounded-xl border border-border/80 bg-bg/50 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border shrink-0 mt-0.5 ${style.pill}`}
                    >
                      <Icon className="w-3 h-3" />
                      {issue.severity}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-sm text-ink">{issue.title}</h4>
                      <span className="text-[11px] text-ink-subtle">{issue.section}</span>
                    </div>
                  </div>

                  {onNavigateSection && issue.targetSectionId && (
                    <button
                      type="button"
                      onClick={() => onNavigateSection(issue.targetSectionId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                    >
                      <span>Fix</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-ink-muted leading-relaxed">{issue.explanation}</p>

                <div className="pt-2 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-ink">Why it matters: </span>
                    <span className="text-ink-muted">{issue.whyItMatters}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-ink">Recommended fix: </span>
                    <span className="text-ink-muted">{issue.solution}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

