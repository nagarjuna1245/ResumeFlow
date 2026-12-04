import { useState } from 'react';
import { Plus, X, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';

export default function KeywordAnalysis({
  keywords,
  customKeywords,
  removedKeywords,
  onAddKeyword,
  onRemoveKeyword,
  onResetOverrides,
}) {
  const [newKeyword, setNewKeyword] = useState('');
  const { extracted, jdMatch } = keywords;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newKeyword.trim()) return;
    onAddKeyword(newKeyword);
    setNewKeyword('');
  };

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 shadow-bezel space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h3 className="font-display font-semibold text-base text-ink">
            Keyword Analysis
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            {jdMatch.hasJobDescription
              ? 'Mode B: Comparing resume against your target job description'
              : 'Mode A: Skills & technologies detected in your resume'}
          </p>
        </div>
        {(customKeywords.length > 0 || removedKeywords.length > 0) && (
          <button
            type="button"
            onClick={onResetOverrides}
            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset custom tags
          </button>
        )}
      </div>

      {/* Mode B: Job Description Match Breakdown */}
      {jdMatch.hasJobDescription ? (
        <div className="space-y-4">
          {/* Manual Add Keyword Form */}
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="Add custom target keyword (e.g., GraphQL)..."
              className="flex-1 rounded-full border border-border bg-bg/60 px-4 py-2 text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Add custom target keyword"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-ink text-white text-xs font-semibold hover:bg-primary transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </form>

          {/* Matched */}
          <div>
            <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Matched Keywords ({jdMatch.matchedKeywords.length})
            </div>
            {jdMatch.matchedKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.matchedKeywords.map((item) => (
                  <span
                    key={item.keyword}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200"
                  >
                    <span>{item.keyword}</span>
                    {item.importance === 'required' && (
                      <span className="text-[10px] font-mono uppercase opacity-75">req</span>
                    )}
                    <button
                      type="button"
                      onClick={() => onRemoveKeyword(item.keyword)}
                      className="hover:text-rose-700 ml-0.5 cursor-pointer"
                      aria-label={`Remove ${item.keyword}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-ink-muted">No target keywords matched yet.</p>
            )}
          </div>

          {/* Missing Keywords */}
          <div>
            <div className="text-xs font-semibold text-rose-700 flex items-center gap-1.5 mb-2">
              <AlertCircle className="w-3.5 h-3.5" />
              Missing from Resume ({jdMatch.missingKeywords.length})
            </div>
            {jdMatch.missingKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.missingKeywords.map((item) => (
                  <span
                    key={item.keyword}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
                      item.importance === 'required'
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    <span>{item.keyword}</span>
                    <span className="text-[10px] font-mono uppercase opacity-75">
                      {item.importance === 'required' ? 'req' : 'pref'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveKeyword(item.keyword)}
                      className="hover:text-ink ml-0.5 cursor-pointer"
                      aria-label={`Ignore ${item.keyword}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-emerald-700 font-medium">
                All extracted target keywords are present in your resume.
              </p>
            )}
            <p className="text-[11px] text-ink-subtle mt-2">
              Only add missing keywords if you genuinely have experience with them.
            </p>
          </div>

          {/* Partially Matched */}
          {jdMatch.partiallyMatchedKeywords.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-amber-700 mb-2">
                Related Terms Present ({jdMatch.partiallyMatchedKeywords.length})
              </div>
              <div className="space-y-1.5">
                {jdMatch.partiallyMatchedKeywords.map((item) => (
                  <div
                    key={item.keyword}
                    className="text-xs text-ink-muted bg-bg px-3 py-2 rounded-xl border border-border/70 flex items-center justify-between gap-2"
                  >
                    <span>
                      Target <strong className="text-ink">{item.keyword}</strong>
                    </span>
                    <span className="font-mono text-[11px]">
                      Related found: {item.matchedRelated.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Mode A: General Detected Keywords */
        <div className="space-y-3">
          {extracted.found.length > 0 ? (
            Object.entries(extracted.byCategory).map(([category, items]) => (
              <div key={category}>
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                  {category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item.canonical}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-bg text-ink border border-border"
                    >
                      {item.canonical}
                    </span>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-ink-muted">
              No recognized technical or domain keywords detected yet. Add skills, tools, and project technologies to improve keyword visibility.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

