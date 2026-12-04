import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowUpRight, LayoutGrid, PlayCircle } from 'lucide-react';
import { templates, templateCategories } from '../../data/templates';
import { mockResumes } from '../../data/resumeData';
import LazyResumeCard from '../resume/LazyResumeCard';
import TemplateCarousel from './TemplateCarousel';
import ResumeModal from '../resume/ResumeModal';

export default function TemplateGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('carousel');
  const [visibleGridCount, setVisibleGridCount] = useState(8);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedResume, setSelectedResume] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return templates.filter((t) => {
      const matchesCategory =
        selectedCategory === 'All' || t.category === selectedCategory;
      const matchesSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.layout.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleGridCount(8);
  };

  const handleSelectTemplate = (template) => {
    const originalIndex = templates.findIndex((t) => t.id === template.id);
    const resumeIndex = (originalIndex >= 0 ? originalIndex : 0) % mockResumes.length;
    setSelectedTemplate(template);
    setSelectedResume(mockResumes[resumeIndex]);
    setIsModalOpen(true);
  };

  const gridSlice = filteredTemplates.slice(0, visibleGridCount);
  const hasMoreInGrid = visibleGridCount < filteredTemplates.length;

  return (
    <section
      id="templates"
      aria-label="Resume Templates Gallery"
      className="py-16 sm:py-24 bg-bg overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <h2 className="text-h2 font-display font-semibold text-ink">
              60+ templates built for every career stage
            </h2>
            <p className="text-body-lg text-ink-muted mt-3">
              Every layout is ATS-tested, responsive on export, and free to customize.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleGridCount(8);
              }}
              placeholder="Search templates or layouts..."
              className="w-full pl-11 pr-10 py-3 rounded-full border border-border bg-surface text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all shadow-bezel"
              aria-label="Search templates"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink p-1 rounded-full"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {templateCategories.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === 'All'
                  ? templates.length
                  : templates.filter((t) => t.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 min-h-[38px] cursor-pointer ${
                    isSelected
                      ? 'bg-ink text-white'
                      : 'bg-surface text-ink-muted border border-border hover:text-ink hover:border-ink/25'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-bg text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center bg-surface border border-border p-1 rounded-full self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'carousel'
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Stream</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {filteredTemplates.length > 0 ? (
          viewMode === 'carousel' ? (
            <TemplateCarousel
              key={`${selectedCategory}-${searchQuery}`}
              templates={filteredTemplates}
              mockResumes={mockResumes}
              onSelect={handleSelectTemplate}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {gridSlice.map((template, idx) => {
                  const originalIndex = templates.findIndex((t) => t.id === template.id);
                  const resumeIndex =
                    (originalIndex >= 0 ? originalIndex : idx) % mockResumes.length;
                  return (
                    <LazyResumeCard
                      key={template.id}
                      template={template}
                      resume={mockResumes[resumeIndex]}
                      index={idx}
                      enableDetailLink={true}
                    />
                  );
                })}
              </div>

              {hasMoreInGrid && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleGridCount((c) => c + 12)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-border text-sm font-semibold text-ink hover:border-ink/30 transition-colors cursor-pointer"
                  >
                    Show more ({filteredTemplates.length - visibleGridCount} remaining)
                  </button>
                </div>
              )}
            </>
          )
        ) : (
          <div className="text-center py-16 bg-surface rounded-3xl border border-border">
            <p className="text-ink font-display font-semibold text-lg">
              No matching templates
            </p>
            <p className="text-ink-muted text-sm mt-1">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center">
          <Link
            to="/templates"
            className="group inline-flex items-center gap-2.5 pl-6 pr-2 py-2 rounded-full bg-surface border border-border text-ink font-semibold text-sm hover:border-ink/30 transition-all shadow-bezel"
          >
            <span>Explore all {templates.length} templates</span>
            <span className="w-8 h-8 rounded-full bg-bg flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>

      <ResumeModal
        template={selectedTemplate}
        resume={selectedResume}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
