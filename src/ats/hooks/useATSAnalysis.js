import { useState, useEffect, useMemo, useCallback } from 'react';
import { analyzeResume } from '../engine/analyzeResume';

/**
 * Real-time ATS analysis hook connected directly to ResumeBuilderPage state.
 * Uses lightweight 120ms debouncing + memoization so typing stays lag-free.
 */
export function useATSAnalysis({
  personalInfo,
  summaryEntries,
  sections,
  template,
  jobDescription,
  previewRef,
}) {
  const [customKeywords, setCustomKeywords] = useState([]);
  const [removedKeywords, setRemovedKeywords] = useState([]);

  const [debouncedState, setDebouncedState] = useState(() => ({
    personalInfo,
    summaryEntries,
    sections,
    template,
    jobDescription,
    previewElement: null,
  }));

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedState({
        personalInfo,
        summaryEntries,
        sections,
        template,
        jobDescription,
        previewElement: previewRef?.current || null,
      });
    }, 120);
    return () => clearTimeout(timer);
  }, [personalInfo, summaryEntries, sections, template, jobDescription, previewRef]);

  const addCustomKeyword = useCallback((keyword) => {
    const trimmed = (keyword || '').trim();
    if (!trimmed) return;
    setRemovedKeywords((prev) =>
      prev.filter((k) => k.toLowerCase() !== trimmed.toLowerCase())
    );
    setCustomKeywords((prev) => {
      if (prev.some((k) => k.toLowerCase() === trimmed.toLowerCase())) return prev;
      return [...prev, trimmed];
    });
  }, []);

  const removeKeyword = useCallback((keyword) => {
    const trimmed = (keyword || '').trim();
    if (!trimmed) return;
    setCustomKeywords((prev) =>
      prev.filter((k) => k.toLowerCase() !== trimmed.toLowerCase())
    );
    setRemovedKeywords((prev) => {
      if (prev.some((k) => k.toLowerCase() === trimmed.toLowerCase())) return prev;
      return [...prev, trimmed];
    });
  }, []);

  const resetKeywordOverrides = useCallback(() => {
    setCustomKeywords([]);
    setRemovedKeywords([]);
  }, []);

  const analysis = useMemo(() => {
    return analyzeResume({
      ...debouncedState,
      customKeywords,
      removedKeywords,
    });
  }, [debouncedState, customKeywords, removedKeywords]);

  return {
    analysis,
    customKeywords,
    removedKeywords,
    addCustomKeyword,
    removeKeyword,
    resetKeywordOverrides,
  };
}
