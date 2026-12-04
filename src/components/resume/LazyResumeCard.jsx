import { useState, useEffect, useRef, memo } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ArrowUpRight } from 'lucide-react';
import ResumePreview from './ResumePreview';

function LazyResumeCard({
  template,
  resume,
  index,
  onSelect,
  enableDetailLink = false,
}) {
  // Eagerly render only the first 4 cards to keep initial paint snappy
  const [isVisible, setIsVisible] = useState(index !== undefined && index < 4);
  const cardRef = useRef(null);

  useEffect(() => {
    if (isVisible || !cardRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '250px',
        threshold: 0.01,
      }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [isVisible]);

  const cardInner = (
    <div className="bezel-outer h-full transition-transform duration-300 ease-expo-out group-hover:-translate-y-1">
      <div className="bezel-inner p-2.5 sm:p-3 h-full flex flex-col justify-between border border-border/50 group-hover:shadow-ambient-hover transition-shadow duration-300">
        {/* Thumbnail Area */}
        <div className="relative w-full rounded-xl overflow-hidden bg-bg border border-border/60">
          {isVisible ? (
            <ResumePreview template={template} resume={resume} />
          ) : (
            <div className="w-full aspect-[1/1.414] bg-bg flex flex-col justify-between p-4">
              <div className="space-y-2">
                <div
                  className="h-3.5 w-24 rounded"
                  style={{ backgroundColor: `${template.accentColor}35` }}
                />
                <div className="h-2 w-16 bg-ink/10 rounded" />
                <div className="h-1.5 w-full bg-ink/10 rounded mt-4" />
                <div className="h-1.5 w-5/6 bg-ink/10 rounded" />
              </div>
              <div className="space-y-2">
                <div className="h-2 w-20 bg-ink/15 rounded" />
                <div className="h-1.5 w-full bg-ink/10 rounded" />
                <div className="h-1.5 w-4/5 bg-ink/10 rounded" />
              </div>
            </div>
          )}

          {/* Layout Badge */}
          <div className="absolute top-2.5 right-2.5 pointer-events-none">
            <span
              className="inline-flex items-center text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-surface/95 shadow-xs capitalize"
              style={{
                color: template.accentColor,
                border: `1px solid ${template.accentColor}33`,
              }}
            >
              {template.layout.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-3 px-1 pt-0.5 flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: template.accentColor }}
              />
              <h3 className="font-display font-semibold text-ink text-sm truncate group-hover:text-primary transition-colors">
                {template.name}
              </h3>
            </div>
            <div className="text-xs text-ink-muted mt-0.5 flex items-center gap-1.5">
              <span>{template.category}</span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{template.density}</span>
            </div>
          </div>

          <span className="w-8 h-8 rounded-full bg-bg group-hover:bg-primary group-hover:text-white text-ink-muted flex items-center justify-center shrink-0 transition-colors duration-200">
            {enableDetailLink ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </span>
        </div>
      </div>
    </div>
  );

  if (enableDetailLink) {
    return (
      <Link
        ref={cardRef}
        to={`/templates/${template.id}`}
        className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl"
      >
        {cardInner}
      </Link>
    );
  }

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect && onSelect(template)}
      className="group block w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl cursor-pointer"
    >
      {cardInner}
    </button>
  );
}

export default memo(LazyResumeCard);
