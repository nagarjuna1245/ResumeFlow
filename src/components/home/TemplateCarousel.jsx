import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import LazyResumeCard from '../resume/LazyResumeCard';

export default function TemplateCarousel({
  templates,
  mockResumes,
  onSelect,
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [userManuallyPaused, setUserManuallyPaused] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [manualOffset, setManualOffset] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const resumeTimerRef = useRef(null);

  // Respect prefers-reduced-motion changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Automatically pause CSS marquee when scrolled out of viewport to save GPU/battery
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Cap marquee strip to 12 curated items (24 nodes max) so animation stays 60fps on every device
  const showcaseTemplates = useMemo(() => {
    return (templates || []).slice(0, 12);
  }, [templates]);

  const CARD_STRIDE = 304;
  const loopDuration = useMemo(() => {
    const count = showcaseTemplates.length || 1;
    return Math.max(16, count * 4);
  }, [showcaseTemplates.length]);

  const isCurrentlyPaused =
    isReducedMotion || !isInViewport || userManuallyPaused || isPaused || isHovered;

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pauseAndScheduleResume = useCallback(
    (delay = 3500) => {
      clearResumeTimer();
      setIsPaused(true);
      if (!userManuallyPaused && !isReducedMotion) {
        resumeTimerRef.current = setTimeout(() => {
          setIsPaused(false);
        }, delay);
      }
    },
    [clearResumeTimer, userManuallyPaused, isReducedMotion]
  );

  useEffect(() => () => clearResumeTimer(), [clearResumeTimer]);

  const handlePrev = useCallback(() => {
    if (isReducedMotion && containerRef.current) {
      containerRef.current.scrollBy({ left: -CARD_STRIDE, behavior: 'smooth' });
      return;
    }
    setManualOffset((prev) => {
      const halfWidth = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
      let next = prev + CARD_STRIDE;
      if (halfWidth > 0 && next > halfWidth) next -= halfWidth;
      return next;
    });
    pauseAndScheduleResume(3500);
  }, [isReducedMotion, pauseAndScheduleResume]);

  const handleNext = useCallback(() => {
    if (isReducedMotion && containerRef.current) {
      containerRef.current.scrollBy({ left: CARD_STRIDE, behavior: 'smooth' });
      return;
    }
    setManualOffset((prev) => {
      const halfWidth = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
      let next = prev - CARD_STRIDE;
      if (halfWidth > 0 && next < -halfWidth) next += halfWidth;
      return next;
    });
    pauseAndScheduleResume(3500);
  }, [isReducedMotion, pauseAndScheduleResume]);

  const togglePlayPause = () => {
    clearResumeTimer();
    setUserManuallyPaused((prev) => {
      const next = !prev;
      setIsPaused(next);
      return next;
    });
  };

  const duplicatedTemplates = useMemo(() => {
    if (showcaseTemplates.length === 0) return [];
    if (isReducedMotion) return showcaseTemplates;
    return [...showcaseTemplates, ...showcaseTemplates];
  }, [showcaseTemplates, isReducedMotion]);

  return (
    <div className="relative w-full">
      {/* Compact Controls Row */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={togglePlayPause}
          disabled={isReducedMotion}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            isCurrentlyPaused
              ? 'bg-surface text-ink-muted border-border'
              : 'bg-surface text-ink border-border'
          } ${isReducedMotion ? 'opacity-60 cursor-not-allowed' : 'hover:border-ink/30 cursor-pointer'}`}
          aria-label={isCurrentlyPaused ? 'Resume stream' : 'Pause stream'}
        >
          {isCurrentlyPaused ? (
            <>
              <Pause className="w-3 h-3" />
              <span>{isReducedMotion ? 'Static scroll' : 'Paused'}</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <Play className="w-3 h-3 fill-current" />
              <span>Auto-gliding showcase</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-surface border border-border text-ink hover:border-ink/40 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            aria-label="Previous templates"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-surface border border-border text-ink hover:border-ink/40 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            aria-label="Next templates"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Marquee Viewport */}
      <div
        ref={containerRef}
        className={`relative w-full rounded-3xl ${
          isReducedMotion
            ? 'overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory'
            : 'overflow-hidden'
        }`}
        onMouseEnter={() => {
          clearResumeTimer();
          setIsHovered(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          pauseAndScheduleResume(3000);
        }}
        onTouchStart={() => {
          clearResumeTimer();
          setIsPaused(true);
        }}
        onTouchEnd={() => pauseAndScheduleResume(3500)}
        role="region"
        aria-label="Template showcase stream"
      >
        {!isReducedMotion && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-bg to-transparent z-20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-bg to-transparent z-20"
              aria-hidden="true"
            />
          </>
        )}

        <div
          className={!isReducedMotion ? 'transition-transform duration-500 ease-expo-out' : ''}
          style={
            !isReducedMotion
              ? { transform: `translate3d(${manualOffset}px, 0, 0)` }
              : undefined
          }
        >
          <div
            ref={trackRef}
            className={`infinite-carousel-track flex gap-5 py-2 px-2 ${
              isCurrentlyPaused ? 'is-paused' : ''
            }`}
            style={{ '--carousel-duration': `${loopDuration}s` }}
          >
            {duplicatedTemplates.map((template, idx) => {
              const resumeIndex = idx % mockResumes.length;
              const assignedResume = mockResumes[resumeIndex];
              const batch = idx < showcaseTemplates.length ? 'a' : 'b';

              return (
                <div
                  key={`stream-${batch}-${template.id}-${idx}`}
                  className={`w-[260px] sm:w-[284px] shrink-0 ${
                    isReducedMotion ? 'snap-start' : ''
                  }`}
                >
                  <LazyResumeCard
                    template={template}
                    resume={assignedResume}
                    index={idx}
                    onSelect={onSelect}
                    enableDetailLink={true}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
