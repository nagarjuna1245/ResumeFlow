import { useState } from 'react';
import ATSScore from './ATSScore';
import CategoryBreakdown from './CategoryBreakdown';
import JobDescriptionMatcher from './JobDescriptionMatcher';
import KeywordAnalysis from './KeywordAnalysis';
import IssueList from './IssueList';
import SuggestionsPanel from './SuggestionsPanel';
import ResumeHealth from './ResumeHealth';

export default function ATSDashboard({
  analysis,
  jobDescription,
  onJobDescriptionChange,
  onClearJobDescription,
  customKeywords,
  removedKeywords,
  onAddKeyword,
  onRemoveKeyword,
  onResetKeywordOverrides,
  onNavigateSection,
}) {
  const [activeSubTab, setActiveSubTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'keywords', label: 'Keywords & JD' },
    { id: 'issues', label: `Issues (${analysis.issues.length})` },
    { id: 'health', label: 'Health' },
  ];

  return (
    <div className="space-y-4">
      {/* Overall Score Gauge */}
      <ATSScore
        score={analysis.overallScore}
        band={analysis.band}
        issueCounts={analysis.issueCounts}
      />

      {/* Sub-Navigation Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeSubTab === tab.id
                ? 'bg-ink text-white'
                : 'bg-surface text-ink-muted border border-border hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeSubTab === 'overview' && (
        <div className="space-y-4">
          <CategoryBreakdown categories={analysis.categories} />
          <SuggestionsPanel
            issues={analysis.issues}
            onNavigateSection={onNavigateSection}
          />
        </div>
      )}

      {activeSubTab === 'keywords' && (
        <div className="space-y-4">
          <JobDescriptionMatcher
            jobDescription={jobDescription}
            onChange={onJobDescriptionChange}
            onClear={onClearJobDescription}
            jdMatch={analysis.keywords.jdMatch}
          />
          <KeywordAnalysis
            keywords={analysis.keywords}
            customKeywords={customKeywords}
            removedKeywords={removedKeywords}
            onAddKeyword={onAddKeyword}
            onRemoveKeyword={onRemoveKeyword}
            onResetOverrides={onResetKeywordOverrides}
          />
        </div>
      )}

      {activeSubTab === 'issues' && (
        <IssueList
          issues={analysis.issues}
          onNavigateSection={onNavigateSection}
        />
      )}

      {activeSubTab === 'health' && <ResumeHealth health={analysis.health} />}
    </div>
  );
}

