import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, FileDown, Sliders, LayoutTemplate, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    id: 'pick',
    step: '01',
    title: 'Pick an ATS-safe layout',
    description:
      'Choose from 60+ recruiter-approved layouts across Modern, Executive, Technical, and Minimal styles.',
    icon: LayoutTemplate,
    renderVisual: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span className="font-mono uppercase tracking-wider">Template Library</span>
          <span className="text-primary font-semibold">60+ Layouts</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 sm:p-4 bg-surface rounded-2xl border-2 border-primary shadow-sm space-y-2.5">
            <div className="h-2.5 w-12 bg-primary rounded-full" />
            <div className="h-1.5 w-full bg-ink/10 rounded-full" />
            <div className="h-1.5 w-4/5 bg-ink/10 rounded-full" />
            <div className="h-16 sm:h-20 w-full bg-primary-soft rounded-xl border border-primary/20 flex items-center justify-center">
              <span className="text-[10px] font-semibold text-primary">Selected</span>
            </div>
          </div>
          <div className="p-3 sm:p-4 bg-surface rounded-2xl border border-border space-y-2.5 opacity-85">
            <div className="h-2.5 w-10 bg-ink rounded-full" />
            <div className="h-1.5 w-full bg-ink/10 rounded-full" />
            <div className="h-1.5 w-3/4 bg-ink/10 rounded-full" />
            <div className="h-16 sm:h-20 w-full bg-bg rounded-xl border border-border/60" />
          </div>
          <div className="p-3 sm:p-4 bg-surface rounded-2xl border border-border space-y-2.5 opacity-85">
            <div className="h-2.5 w-9 bg-ink/60 rounded-full" />
            <div className="h-1.5 w-full bg-ink/10 rounded-full" />
            <div className="h-1.5 w-2/3 bg-ink/10 rounded-full" />
            <div className="h-16 sm:h-20 w-full bg-bg rounded-xl border border-border/60" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'write',
    step: '02',
    title: 'Add experience with AI prompts',
    description:
      'Turn rough notes into measurable, action-verb bullet points tailored to your target role.',
    icon: Sparkles,
    renderVisual: () => (
      <div className="bg-surface rounded-2xl p-5 sm:p-6 border border-border space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-sm font-display font-semibold text-ink">
            Senior Product Manager
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary-soft px-2.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Impact Rewrite
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-bg border border-border/80 text-sm text-ink-muted leading-relaxed">
          &ldquo;Spearheaded checkout redesign across web and mobile, lifting conversion by{' '}
          <strong className="text-ink font-semibold">34%</strong> and cutting drop-off by 18%.&rdquo;
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-mono text-success flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" />
            Action verb + metric verified
          </span>
          <span className="text-xs font-semibold bg-ink text-white px-3.5 py-1.5 rounded-full">
            Inserted
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'customize',
    step: '03',
    title: 'Fine-tune typography and spacing',
    description:
      'Adjust accent colors, section order, font pairings, and page density in real time with zero layout glitches.',
    icon: Sliders,
    renderVisual: () => (
      <div className="bg-surface rounded-2xl p-5 sm:p-6 border border-border space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">Accent Color</span>
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-5 rounded-full bg-primary ring-2 ring-primary ring-offset-2" />
            <span className="w-5 h-5 rounded-full bg-ink" />
            <span className="w-5 h-5 rounded-full bg-[#0F766E]" />
            <span className="w-5 h-5 rounded-full bg-[#1D4ED8]" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-ink-muted">
            <span>Section Rhythm</span>
            <span className="font-mono text-ink font-medium tabular-nums">16 px</span>
          </div>
          <div className="w-full h-2 bg-bg rounded-full overflow-hidden border border-border/60">
            <div className="w-2/3 h-full bg-primary rounded-full" />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-3 border-t border-border/70">
          <span className="text-ink-muted">Heading Font</span>
          <span className="font-display font-semibold text-ink text-sm">General Sans</span>
        </div>
      </div>
    ),
  },
  {
    id: 'export',
    step: '04',
    title: 'Download crisp vector PDFs',
    description:
      'Export selectable, print-ready PDFs as many times as you need for every role you apply to.',
    icon: FileDown,
    renderVisual: () => (
      <div className="bg-surface rounded-2xl p-6 border border-border flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-success/10 text-success flex items-center justify-center mb-3.5">
          <FileDown className="w-6 h-6" />
        </div>
        <div className="text-base font-display font-semibold text-ink">
          Elena_Vance_Resume_2026.pdf
        </div>
        <div className="text-xs font-mono text-ink-muted mt-1">
          Vector PDF · Selectable Text · 138 KB
        </div>
        <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-success font-semibold bg-success/10 px-3.5 py-1.5 rounded-full">
          <Check className="w-3.5 h-3.5" />
          Ready for ATS Submission
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = steps[activeIndex];

  return (
    <section
      id="how-it-works"
      aria-label="How ResumeFlow Works"
      className="py-16 sm:py-24 bg-surface/65 border-y border-border/70"
    >
      <div id="resume-builder" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-primary mb-3">
              Workflow
            </span>
            <h2 className="text-h2 font-display font-semibold text-ink">
              From blank page to hired in four focused steps
            </h2>
          </div>

          <Link
            to="/builder"
            className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-primary transition-all duration-300 ease-expo-out self-start lg:self-auto whitespace-nowrap"
          >
            <span>Try the builder</span>
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Interactive Workbench: Left Step List + Right Live Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left: Step Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Resume building steps">
            {steps.map((item, idx) => {
              const isActive = idx === activeIndex;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-start gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-surface border-ink/20 shadow-ambient'
                      : 'bg-transparent border-border/70 hover:bg-surface/60 hover:border-border'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-semibold text-base sm:text-lg text-ink">
                        {item.title}
                      </h3>
                      <Icon
                        className={`w-4 h-4 shrink-0 hidden sm:block ${
                          isActive ? 'text-primary' : 'text-ink-subtle'
                        }`}
                      />
                    </div>
                    <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Double-Bezel Stage */}
          <div className="lg:col-span-7 bezel-outer flex">
            <div className="bezel-inner flex-1 p-6 sm:p-10 bg-bg/75 border border-border/60 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-surface border border-border text-ink">
                    Step {currentStep.step}
                  </span>
                  <span className="text-sm font-medium text-ink-muted">
                    {currentStep.title}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {steps.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Jump to step ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIndex ? 'w-6 bg-primary' : 'w-1.5 bg-border hover:bg-ink/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="my-auto py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                  >
                    {currentStep.renderVisual()}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between text-xs text-ink-muted pt-3 border-t border-border/70">
                <span>Real-time browser preview · No install</span>
                <span className="font-mono">Autosaved locally</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
