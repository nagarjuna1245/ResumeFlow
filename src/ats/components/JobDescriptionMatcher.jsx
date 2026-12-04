import { X, Briefcase } from 'lucide-react';

export default function JobDescriptionMatcher({
  jobDescription,
  onChange,
  onClear,
  jdMatch,
}) {
  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-base text-ink">
            Target Job Description Matcher
          </h3>
        </div>
        {jobDescription && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-ink px-2.5 py-1 rounded-full bg-bg border border-border cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      <p className="text-xs text-ink-muted">
        Paste a job description below to compare required and preferred skills locally in your browser. Nothing is sent to any server.
      </p>

      <textarea
        value={jobDescription}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job requirements, responsibilities, and desired skills here..."
        rows={5}
        className="w-full rounded-xl border border-border bg-bg/60 p-3.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-y"
        aria-label="Target job description"
      />

      {jdMatch?.hasJobDescription && (
        <div className="pt-1 flex items-center justify-between gap-4 text-xs">
          <span className="text-ink-muted">
            Extracted <strong className="text-ink">{jdMatch.allExtractedKeywords.length}</strong> target keywords
          </span>
          <span className="font-mono font-bold text-sm text-ink tabular-nums">
            {jdMatch.matchPercentage}% weighted match
          </span>
        </div>
      )}
    </div>
  );
}

