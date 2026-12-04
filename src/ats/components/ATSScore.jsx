export default function ATSScore({ score, band, issueCounts }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 sm:p-6 shadow-bezel">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        {/* Circular Progress Gauge */}
        <div className="relative w-28 h-28 shrink-0 mx-auto sm:mx-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 110 110" aria-hidden="true">
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="none"
              stroke="#EFECE4"
              strokeWidth="9"
            />
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="none"
              stroke={band.color}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display font-bold text-3xl text-ink tabular-nums leading-none">
              {score}
            </span>
            <span className="text-[11px] font-mono text-ink-muted mt-0.5">/ 100</span>
          </div>
        </div>

        {/* Score Summary */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${band.bgClass}`}
            >
              {band.label}
            </span>
            <span className="text-[11px] font-mono text-ink-subtle">
              Live Local Analysis
            </span>
          </div>

          <p className="text-sm text-ink leading-relaxed">{band.summary}</p>

          {/* Issue Counts */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              {issueCounts.critical} Critical
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {issueCounts.warning} Warnings
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-ink-muted bg-bg px-2.5 py-1 rounded-full border border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" />
              {issueCounts.suggestion} Suggestions
            </span>
          </div>

          <p className="text-[11px] text-ink-subtle mt-2.5">
            Guidance score based on ATS parsing, structure, and keyword rules (not an official employer threshold).
          </p>
        </div>
      </div>
    </div>
  );
}

