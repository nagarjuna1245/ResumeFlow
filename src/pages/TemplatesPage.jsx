import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { templates, templateCategories } from '../data/templates';
import { mockResumes } from '../data/resumeData';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import LazyResumeCard from '../components/resume/LazyResumeCard';

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(16);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return templates.filter((t) => {
      const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
      const matchesSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.layout.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(16);
  };

  const visibleTemplates = filteredTemplates.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTemplates.length;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-bg text-ink">
      <Navbar />

      <main id="main-content" className="flex-grow">
        {/* Header */}
        <section className="pt-10 sm:pt-14 pb-8 sm:pb-10 border-b border-border/70">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-primary mb-3">
                  Template Library
                </span>
                <h1 className="text-hero font-display font-semibold text-ink">
                  60+ ATS-tested resume templates
                </h1>
                <p className="text-body-lg text-ink-muted mt-3 max-w-[48ch]">
                  Pick a layout tailored to your industry, customize colors and typography, and export unlimited vector PDFs for free.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(16);
                  }}
                  placeholder="Search templates or styles..."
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

            {/* Category Filter Pills */}
            <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {templateCategories.map((category) => {
                const isSelected = activeCategory === category;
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
          </div>
        </section>

        {/* Grid */}
        <section className="py-10 sm:py-14">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-6">
              <span>
                Showing <strong className="text-ink">{visibleTemplates.length}</strong> of{' '}
                <strong className="text-ink">{filteredTemplates.length}</strong> templates
              </span>
            </div>

            {visibleTemplates.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                  {visibleTemplates.map((template, index) => {
                    const originalIndex = templates.findIndex((t) => t.id === template.id);
                    const resumeIndex =
                      (originalIndex >= 0 ? originalIndex : index) % mockResumes.length;
                    return (
                      <LazyResumeCard
                        key={template.id}
                        template={template}
                        resume={mockResumes[resumeIndex]}
                        index={index}
                        enableDetailLink={true}
                      />
                    );
                  })}
                </div>

                {hasMore && (
                  <div className="mt-12 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 16)}
                      className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-surface border border-border text-sm font-semibold text-ink hover:border-ink/30 transition-colors shadow-bezel cursor-pointer"
                    >
                      Load more templates ({filteredTemplates.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20 bg-surface rounded-3xl border border-border">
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
                    setActiveCategory('All');
                  }}
                  className="mt-4 inline-flex items-center text-primary text-sm font-semibold hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
