import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section
      aria-label="Call to action"
      className="py-16 sm:py-24 bg-ink text-white relative overflow-hidden"
    >
      {/* Static radial highlight (zero GPU blur repaint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 0%, rgba(225, 29, 72, 0.22) 0%, rgba(18, 19, 26, 0) 75%)',
        }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-h2 font-display font-semibold text-white">
            Your next role starts with a clearer story.
          </h2>

          <p className="text-body-lg text-white/75 mt-4 max-w-[42ch]">
            Join over four million professionals who built and exported their resume with ResumeFlow.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/builder"
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-primary text-white font-semibold text-sm sm:text-base hover:bg-primary-dark transition-all duration-300 ease-expo-out active:scale-[0.98] shadow-primary-glow min-h-[50px]"
            >
              <span>Start building</span>
              <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/templates"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 border border-white/15 text-white font-semibold text-sm sm:text-base hover:bg-white/15 transition-colors min-h-[50px]"
            >
              Browse templates
            </Link>
          </div>

          <p className="mt-5 font-mono text-xs text-white/55">
            No credit card · Unlimited free exports · Instant vector PDF
          </p>
        </div>
      </div>
    </section>
  );
}
