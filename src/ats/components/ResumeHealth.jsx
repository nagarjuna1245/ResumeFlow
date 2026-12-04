import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export default function ResumeHealth({ health }) {
  const {
    wordCount,
    charCount,
    sectionCount,
    bulletCount,
    avgSentenceLength,
    lengthGuidance,
    presentSections,
    formattingChecks,
  } = health;

  const sectionItems = [
    { label: 'Summary', ok: presentSections.summary },
    { label: 'Experience', ok: presentSections.experience },
    { label: 'Projects', ok: presentSections.projects },
    { label: 'Skills', ok: presentSections.skills },
    { label: 'Education', ok: presentSections.education },
    { label: 'Certifications', ok: presentSections.certifications, optional: true },
  ];

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-5">
      <h3 className="font-display font-semibold text-base text-ink">
        Resume Health &amp; Readability
      </h3>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-bg border border-border/70">
          <div className="font-display font-bold text-xl text-ink tabular-nums">
            {wordCount}
          </div>
          <div className="text-[11px] text-ink-muted">Words ({charCount} chars)</div>
        </div>
        <div className="p-3 rounded-xl bg-bg border border-border/70">
          <div className="font-display font-bold text-xl text-ink tabular-nums">
            {sectionCount}
          </div>
          <div className="text-[11px] text-ink-muted">Active Sections</div>
        </div>
        <div className="p-3 rounded-xl bg-bg border border-border/70">
          <div className="font-display font-bold text-xl text-ink tabular-nums">
            {bulletCount}
          </div>
          <div className="text-[11px] text-ink-muted">Bullet Points</div>
        </div>
        <div className="p-3 rounded-xl bg-bg border border-border/70">
          <div className="font-display font-bold text-xl text-ink tabular-nums">
            {avgSentenceLength}
          </div>
          <div className="text-[11px] text-ink-muted">Avg Words / Sentence</div>
        </div>
      </div>

      <p className="text-xs text-ink-muted bg-bg/70 px-3.5 py-2.5 rounded-xl border border-border/70">
        <strong className="text-ink">Length Guidance:</strong> {lengthGuidance}
      </p>

      {/* Section Completeness */}
      <div>
        <div className="text-xs font-semibold text-ink mb-2">Section Completeness</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {sectionItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-bg/60 border border-border/70"
            >
              {item.ok ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : item.optional ? (
                <AlertCircle className="w-3.5 h-3.5 text-ink-subtle shrink-0" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              )}
              <span className={item.ok ? 'text-ink font-medium' : 'text-ink-muted'}>
                {item.label}
                {item.optional && !item.ok ? ' (opt)' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Formatting & Export Verification */}
      <div className="pt-3 border-t border-border/70 space-y-2 text-xs">
        <div className="font-semibold text-ink">Formatting &amp; Export Checks</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-ink-muted">
          <div>
            Layout:{' '}
            <strong className="text-ink capitalize">
              {formattingChecks.layoutType.replace('-', ' ')}
            </strong>
          </div>
          <div>
            Export DOM:{' '}
            <strong className="text-ink">
              {formattingChecks.domInspection.verified
                ? `Verified (${formattingChecks.domInspection.tableCount} tables, ${formattingChecks.domInspection.svgCount} icons)`
                : 'Not mounted'}
            </strong>
          </div>
        </div>
        <div className="text-[11px] text-ink-subtle">
          Binary PDF stream check:{' '}
          <span className="font-mono uppercase text-amber-700">
            {formattingChecks.domInspection.pdfBinaryVerification.status}
          </span>{' '}
          — {formattingChecks.domInspection.pdfBinaryVerification.reason}
        </div>
      </div>
    </div>
  );
}

