import { useRef, useState, useEffect, memo } from 'react';
import ResumeDocument from './ResumeDocument';

function ResumePreview({ template, resume, className = '' }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.32);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = null;
    const updateScale = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth;
      const calculatedScale = containerWidth / 800;
      if (calculatedScale > 0) {
        setScale((prev) => (Math.abs(prev - calculatedScale) > 0.002 ? calculatedScale : prev));
      }
    };

    updateScale();

    const resizeObserver = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScale);
    });

    resizeObserver.observe(el);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-[1/1.414] overflow-hidden bg-white rounded-xl select-none pointer-events-none ${className}`}
    >
      <div
        className="absolute top-0 left-0 w-[800px] h-[1131px]"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <ResumeDocument template={template} resume={resume} />
      </div>
    </div>
  );
}

export default memo(ResumePreview);
