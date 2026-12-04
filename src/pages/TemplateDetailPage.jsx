import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Maximize2,
} from 'lucide-react';
import { templates } from '../data/templates';
import { resumeData } from '../data/resumeData';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import ResumePreview from '../components/resume/ResumePreview';
import LazyResumeCard from '../components/resume/LazyResumeCard';

export default function TemplateDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentLightboxIndex, setCurrentLightboxIndex] = useState(0);

  const template = useMemo(() => templates.find((t) => t.id === id), [id]);

  useEffect(() => {
    if (!template) {
      navigate('/templates', { replace: true });
      return;
    }
    window.scrollTo(0, 0);
  }, [template, navigate]);

  const sampleResume = useMemo(() => {
    if (!template) return resumeData[0];
    const matching = resumeData.filter((r) => {
      if (template.category === 'Technical') {
        return r.category === 'Software Engineering' || r.category === 'Data Analysis';
      }
      if (template.category === 'Executive') {
        return r.seniority === 'Executive' || r.seniority === 'Senior';
      }
      if (template.category === 'Creative') {
        return (
          r.category === 'Product Design' ||
          r.category === 'Marketing' ||
          r.category === 'Content'
        );
      }
      return true;
    });
    const idx = Math.max(0, templates.findIndex((t) => t.id === id));
    const pool = matching.length > 0 ? matching : resumeData;
    return pool[idx % pool.length];
  }, [template, id]);

  const relatedTemplates = useMemo(() => {
    if (!template) return [];
    const sameCat = templates
      .filter((t) => t.category === template.category && t.id !== id)
      .slice(0, 4);
    if (sameCat.length < 4) {
      const others = templates
        .filter((t) => t.category !== template.category && t.id !== id)
        .slice(0, 4 - sameCat.length);
      return [...sameCat, ...others];
    }
    return sameCat;
  }, [template, id]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  if (!template) return null;

  const handleUseTemplate = () => {
    navigate(`/editor/new?templateId=${id}`, {
      state: { template, resumeData: sampleResume },
    });
  };

  const navigateLightbox = (direction) => {
    const allTemplates = [template, ...relatedTemplates];
    setCurrentLightboxIndex((prev) =>
      direction === 'next'
        ? (prev + 1) % allTemplates.length
        : (prev - 1 + allTemplates.length) % allTemplates.length
    );
  };

  const getTemplateDescription = (tpl) => {
    const descriptions = {
      Modern:
        'A clean, contemporary hierarchy with sharp typographic contrast tailored for product, creative, and tech teams.',
      Classic:
        'A timeless editorial structure with disciplined spacing suited for legal, academic, and corporate roles.',
      Creative:
        'An expressive visual structure that balances personality with strict ATS readability.',
      Executive:
        'A composed leadership format engineered for senior, director, and VP-level career narratives.',
      Minimal:
        'A stripped-back, high-whitespace layout that keeps attention squarely on achievements.',
      Technical:
        'A structured, high-clarity layout optimized for engineering, data, and systems roles.',
    };
    return (
      descriptions[tpl.category] ||
      'A recruiter-tested resume layout engineered for clean parsing and fast scanning.'
    );
  };

  const activeLightboxTemplate =
    currentLightboxIndex === 0 ? template : relatedTemplates[currentLightboxIndex - 1];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-bg text-ink">
      <Navbar />

      <main id="main-content" className="flex-grow max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="flex items-center gap-2 text-xs text-ink-muted flex-wrap">
            <li>
              <Link to="/" className="hover:text-ink inline-flex items-center gap-1 transition-colors">
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/templates" className="hover:text-ink transition-colors">
                Templates
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink font-semibold truncate">{template.name}</li>
          </ol>
        </nav>

        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          {/* Left: Double-Bezel Preview */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="bezel-outer">
              <div
                onClick={() => {
                  setCurrentLightboxIndex(0);
                  setIsLightboxOpen(true);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCurrentLightboxIndex(0);
                    setIsLightboxOpen(true);
                  }
                }}
                aria-label={`Zoom preview of ${template.name}`}
                className="bezel-inner group relative overflow-hidden border border-border/60 cursor-zoom-in"
              >
                <ResumePreview template={template} resume={sampleResume} />

                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink/85 text-white text-xs font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Zoom preview</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="lg:col-span-6 xl:col-span-6 lg:sticky lg:top-24 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-ink">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: template.accentColor }}
                />
                {template.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-ink-muted capitalize">
                {template.layout.replace('-', ' ')}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-ink-muted capitalize">
                {template.density} density
              </span>
            </div>

            <h1 className="text-h2 font-display font-semibold text-ink">
              {template.name} Resume Template
            </h1>

            <p className="text-body-lg text-ink-muted leading-relaxed">
              {getTemplateDescription(template)}
            </p>

            <ul className="space-y-3 pt-1">
              {[
                'Verified ATS parsing across Greenhouse, Lever, and Workday',
                'Customizable accent palette, fonts, and section order',
                'Unlimited watermark-free vector PDF exports',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleUseTemplate}
                className="group inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2 py-2 rounded-full bg-ink text-white font-semibold text-sm sm:text-base hover:bg-primary transition-colors duration-300 ease-expo-out active:scale-[0.98] shadow-ambient min-h-[50px] cursor-pointer"
              >
                <span>Use this template</span>
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <Link
                to="/templates"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-surface border border-border text-ink font-semibold text-sm sm:text-base hover:border-ink/30 transition-colors min-h-[50px]"
              >
                All templates
              </Link>
            </div>

            <p className="text-xs text-ink-muted pt-1">
              Free forever · No watermarks · Instant PDF export
            </p>
          </div>
        </section>

        {/* Related Templates */}
        <section className="pt-12 border-t border-border/80">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-h3 font-display font-semibold text-ink">
              Similar templates you might like
            </h2>
            <Link
              to="/templates"
              className="text-sm font-semibold text-primary hover:underline shrink-0"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedTemplates.map((rel, idx) => {
              const relatedIndex = templates.findIndex((t) => t.id === rel.id);
              const resume = resumeData[(relatedIndex >= 0 ? relatedIndex : idx) % resumeData.length];
              return (
                <LazyResumeCard
                  key={rel.id}
                  template={rel}
                  resume={resume}
                  index={idx}
                  enableDetailLink={true}
                />
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      {/* Responsive Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLightboxOpen(false)}
              className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-50"
            />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative max-w-3xl w-full max-h-[90dvh] bg-surface rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto border border-border"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-bg/70">
                  <span className="font-display font-semibold text-sm text-ink">
                    {activeLightboxTemplate.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateLightbox('prev')}
                      className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-ink hover:border-ink/30"
                      aria-label="Previous template"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox('next')}
                      className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-ink hover:border-ink/30"
                      aria-label="Next template"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(false)}
                      className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-ink hover:border-ink/30"
                      aria-label="Close lightbox"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-6 overflow-y-auto bg-bg/40">
                  <div className="max-w-xl mx-auto">
                    <ResumePreview template={activeLightboxTemplate} resume={sampleResume} />
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
