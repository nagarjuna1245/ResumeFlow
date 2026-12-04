import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResumeHeroMockup from './ResumeHeroMockup';

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative pt-8 sm:pt-12 lg:pt-16 pb-14 lg:pb-20 overflow-hidden bg-paper-dots"
    >
      {/* Lightweight static radial ambient wash (zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 78% 28%, rgba(225, 29, 72, 0.08) 0%, rgba(246, 244, 239, 0) 70%), radial-gradient(45% 45% at 15% 75%, rgba(18, 19, 26, 0.04) 0%, rgba(246, 244, 239, 0) 70%)',
        }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-surface border border-border px-3.5 py-1.5 shadow-bezel mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-ink">
                Free forever · No watermark
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.32, 0.72, 0, 1] }}
              className="text-hero font-display font-semibold text-ink tracking-tight"
            >
              Build a job-winning{' '}
              <span className="text-primary italic font-semibold inline-block pb-1">
                resume
              </span>{' '}
              in minutes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.32, 0.72, 0, 1] }}
              className="text-body-lg text-ink-muted mt-5 max-w-[46ch]"
            >
              Sixty ATS-tested templates, real-time layout control, and instant vector PDF exports. No credit card or paywalls.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
            >
              <Link
                to="/builder"
                className="group inline-flex items-center justify-center gap-3 pl-6 pr-2 py-2 rounded-full bg-ink text-white font-semibold text-sm sm:text-base hover:bg-primary transition-all duration-300 ease-expo-out active:scale-[0.98] shadow-ambient whitespace-nowrap min-h-[50px]"
              >
                <span>Start building</span>
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                to="/templates"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-surface border border-border text-ink font-semibold text-sm sm:text-base hover:border-ink/30 hover:bg-surface-muted/40 transition-all duration-200 active:scale-[0.98] whitespace-nowrap min-h-[50px]"
              >
                Browse templates
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Double-Bezel Live Resume Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <ResumeHeroMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
