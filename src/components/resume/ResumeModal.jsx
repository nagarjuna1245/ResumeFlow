import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import ResumePreview from './ResumePreview';

export default function ResumeModal({ template, resume, isOpen, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!template || !resume) return null;

  const handleUseTemplate = () => {
    onClose();
    navigate(`/editor/new?templateId=${template.id}`, {
      state: { template, resumeData: resume },
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="relative w-full max-w-5xl max-h-[92dvh] bg-surface rounded-3xl shadow-2xl flex flex-col pointer-events-auto overflow-hidden border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-border bg-bg/60">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: template.accentColor }}
                  />
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-display font-semibold text-ink truncate">
                      {template.name}
                    </h2>
                    <p className="text-xs text-ink-muted capitalize truncate">
                      {template.category} · {template.layout.replace('-', ' ')} · {template.density}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full hover:bg-ink/5 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body (stacks on mobile, split on desktop) */}
              <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
                <div className="flex-1 bg-bg/50 p-4 sm:p-6 md:overflow-y-auto">
                  <div className="max-w-xl mx-auto bezel-outer">
                    <div className="bezel-inner overflow-hidden">
                      <ResumePreview template={template} resume={resume} />
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-80 bg-surface border-t md:border-t-0 md:border-l border-border p-5 sm:p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                        Specifications
                      </h3>
                      <div className="space-y-2.5 text-sm">
                        <div className="flex justify-between py-1.5 border-b border-border/60">
                          <span className="text-ink-muted">Layout</span>
                          <span className="font-medium text-ink capitalize">
                            {template.layout.replace('-', ' ')}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-border/60">
                          <span className="text-ink-muted">Category</span>
                          <span className="font-medium text-ink">{template.category}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-border/60">
                          <span className="text-ink-muted">Density</span>
                          <span className="font-medium text-ink capitalize">{template.density}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-border/60">
                          <span className="text-ink-muted">ATS Check</span>
                          <span className="font-semibold text-success flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleUseTemplate}
                    className="group w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-ink text-white font-semibold text-sm hover:bg-primary transition-colors cursor-pointer"
                  >
                    <span>Use this template</span>
                    <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
