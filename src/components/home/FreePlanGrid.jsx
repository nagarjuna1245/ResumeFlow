import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  Download,
  Layout,
  UploadCloud,
  Sparkles,
  Lock,
  ArrowUpRight,
  Check,
} from 'lucide-react';

const freeFeatures = [
  {
    icon: FileText,
    title: 'First resume free forever',
    description: 'Create, edit, and keep your primary resume active with no expiring trial.',
  },
  {
    icon: Download,
    title: 'Unlimited vector PDFs',
    description: 'Update anytime and export crisp, watermark-free PDFs whenever you apply.',
  },
  {
    icon: Layout,
    title: '60+ adaptable layouts',
    description: 'Customize accent color, typography, section order, and spacing in one click.',
  },
  {
    icon: UploadCloud,
    title: 'Import existing resume',
    description: 'Bring in an existing PDF or DOCX and let the editor structure your sections.',
  },
  {
    icon: Sparkles,
    title: 'AI bullet refinement',
    description: 'Turn plain job duties into concise, achievement-driven resume statements.',
  },
  {
    icon: Lock,
    title: 'Strict data ownership',
    description: 'Zero third-party ad tracking. Delete your account and files anytime.',
  },
];

export default function FreePlanGrid() {
  return (
    <section
      id="pricing"
      aria-label="Free Plan Inclusions"
      className="py-16 sm:py-24 bg-surface border-y border-border/70"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Summary Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-primary mb-3">
              Free Plan
            </span>
            <h2 className="text-h2 font-display font-semibold text-ink">
              Everything required to get hired, at zero cost
            </h2>
            <p className="text-body-lg text-ink-muted mt-3 max-w-[40ch]">
              Build and export your resume without hitting a checkout wall right when you click download.
            </p>

            {/* Double-Bezel Price Anchor Card */}
            <div className="bezel-outer mt-7">
              <div className="bezel-inner p-6 border border-border/60">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-border/70">
                  <div>
                    <div className="font-display font-semibold text-ink text-lg">
                      Forever Free Tier
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      No credit card needed
                    </div>
                  </div>
                  <div className="font-display font-bold text-3xl sm:text-4xl text-ink tabular-nums">
                    $0
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-ink">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>All 60+ ATS-tested resume layouts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>Unlimited edits &amp; PDF exports</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>Zero watermarks on exported files</span>
                  </li>
                </ul>

                <Link
                  to="/builder"
                  className="group mt-6 w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-ink text-white font-semibold text-sm hover:bg-primary transition-colors duration-300 ease-expo-out active:scale-[0.98]"
                >
                  <span>Start building free</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Feature Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {freeFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="p-6 rounded-2xl bg-bg/70 border border-border/80 hover:bg-surface hover:border-ink/15 hover:shadow-ambient transition-all duration-300 ease-expo-out flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-surface border border-border text-ink flex items-center justify-center mb-4 shadow-bezel">
                      <Icon className="w-4 h-4 text-primary" strokeWidth={1.9} />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
