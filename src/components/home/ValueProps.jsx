import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, Sparkles, Check } from 'lucide-react';

export default function ValueProps() {
  return (
    <section aria-label="Core Value Propositions" className="py-16 sm:py-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading (stacked cleanly, no eyebrow) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <h2 className="text-h2 font-display font-semibold text-ink">
            Built to get your application read, not filtered out.
          </h2>
          <p className="text-body-lg text-ink-muted mt-3">
            Every detail is tuned for recruiter legibility, automated parser accuracy, and zero-friction exports.
          </p>
        </motion.div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 1: Dark Feature Anchor (Free Forever) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="md:col-span-2 lg:col-span-5 rounded-3xl bg-ink text-white p-7 sm:p-8 flex flex-col justify-between gap-8 shadow-ambient relative overflow-hidden"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-mono uppercase tracking-wider mb-5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Zero Paywalls</span>
              </div>
              <h3 className="text-h3 font-display font-semibold text-white">
                First resume, free forever
              </h3>
              <p className="text-body text-white/70 mt-2.5">
                Create, edit, and export unlimited high-resolution PDFs with no expiring trial or surprise watermark.
              </p>
            </div>

            {/* Inner Visual Spec Card */}
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                  Export Fee
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums mt-0.5">
                  $0.00
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-white/80">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Unlimited PDF exports</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: ATS Semantic Structure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-4 bezel-outer flex flex-col"
          >
            <div className="bezel-inner p-7 sm:p-8 flex-1 flex flex-col justify-between gap-7 border border-border/50">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-5">
                  <FileCheck2 className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <h3 className="text-h3 font-display font-semibold text-ink">
                  ATS-verified hierarchy
                </h3>
                <p className="text-body text-ink-muted mt-2">
                  Tested against Greenhouse, Lever, and Workday so headings, dates, and skills parse cleanly.
                </p>
              </div>

              <div className="rounded-xl bg-bg p-3.5 border border-border/80 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-ink">
                  <span>Contact &amp; Links</span>
                  <span className="text-success font-semibold">100% Parsed</span>
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div className="h-full w-full bg-success rounded-full" />
                </div>
                <div className="flex items-center justify-between text-ink-muted pt-1">
                  <span>Section Order</span>
                  <span className="text-ink font-medium">Selectable Text</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Privacy First */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-3 rounded-3xl bg-surface-muted/75 border border-border p-7 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border text-ink flex items-center justify-center mb-5 shadow-bezel">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.9} />
              </div>
              <h3 className="text-h3 font-display font-semibold text-ink">
                Privacy by design
              </h3>
              <p className="text-body text-ink-muted mt-2">
                GDPR compliant. Your career history stays yours and can be purged in one click.
              </p>
            </div>

            <div className="pt-4 border-t border-border/80 flex items-center justify-between text-xs font-medium text-ink">
              <span>Third-party ad sharing</span>
              <span className="font-mono px-2 py-0.5 rounded-md bg-surface border border-border text-ink-muted">
                Never
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
