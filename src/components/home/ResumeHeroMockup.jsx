import { Mail, Phone, MapPin, Globe, CheckCircle2, Sparkles } from 'lucide-react';

export default function ResumeHeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Floating ATS Verified Chip (Desktop + Tablet) */}
      <div className="hidden sm:flex items-center gap-2 absolute -top-3 -right-2 z-20 bg-surface border border-border rounded-full pl-2.5 pr-3.5 py-1.5 shadow-ambient">
        <span className="w-6 h-6 rounded-full bg-success/10 text-success flex items-center justify-center">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </span>
        <span className="text-xs font-semibold text-ink tabular-nums">
          98/100 ATS Match
        </span>
      </div>

      {/* Double-Bezel Outer Frame */}
      <div className="bezel-outer shadow-ambient-hover">
        <div className="bezel-inner overflow-hidden border border-border/60">
          {/* Mock Browser / Editor Top Strip */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/70 bg-bg/60">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
            </div>
            <span className="font-mono text-[10px] text-ink-muted tracking-wider uppercase">
              executive-split.pdf
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary-soft px-2 py-0.5 rounded-full">
              <Sparkles className="w-2.5 h-2.5" />
              Live Preview
            </span>
          </div>

          {/* Responsive Resume Sheet (scales fluidly on all mobile widths) */}
          <div className="grid grid-cols-12 bg-surface text-left">
            {/* Left Sidebar */}
            <div className="col-span-4 bg-ink text-white p-3.5 sm:p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary text-white font-display font-bold text-sm sm:text-base flex items-center justify-center mb-3 shadow-sm">
                  EV
                </div>
                <h2 className="font-display font-bold text-xs sm:text-base leading-tight text-white">
                  Elena Vance
                </h2>
                <p className="text-[9px] sm:text-[11px] text-white/70 mt-0.5 leading-snug">
                  Staff Product Designer
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-[8px] sm:text-[10px] text-white/75">
                  <div className="flex items-center gap-1.5 truncate">
                    <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary shrink-0" />
                    <span className="truncate">elena@vance.io</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary shrink-0" />
                    <span>+1 (415) 890-4120</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary shrink-0" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary shrink-0" />
                    <span>elenavance.design</span>
                  </div>
                </div>
              </div>

              {/* Core Skills */}
              <div>
                <div className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-white/50 mb-2">
                  Core Skills
                </div>
                <div className="flex flex-wrap gap-1">
                  {['Design Systems', 'Figma', 'Prototyping', 'UX Strategy', 'React'].map((skill) => (
                    <span
                      key={skill}
                      className="text-[7px] sm:text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Main Column */}
            <div className="col-span-8 p-3.5 sm:p-5 space-y-3.5 sm:space-y-4">
              {/* Summary */}
              <div>
                <div className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-primary font-semibold mb-1">
                  Profile
                </div>
                <p className="text-[9px] sm:text-[11px] text-ink-muted leading-relaxed">
                  Product design leader with 8+ years shipping developer tools and consumer SaaS platforms from zero to 10M+ active users.
                </p>
              </div>

              {/* Experience */}
              <div>
                <div className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-primary font-semibold mb-2">
                  Experience
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-bold text-[10px] sm:text-xs text-ink">
                        Linear Labs · Staff Designer
                      </span>
                      <span className="font-mono text-[8px] sm:text-[9px] text-ink-subtle shrink-0">
                        2023–Now
                      </span>
                    </div>
                    <ul className="mt-1 space-y-1 text-[8.5px] sm:text-[10.5px] text-ink-muted leading-snug">
                      <li className="flex gap-1.5">
                        <span className="text-primary font-bold">•</span>
                        <span>Architected multi-platform design tokens across web and desktop, cutting UI defects by 42%.</span>
                      </li>
                      <li className="flex gap-1.5">
                        <span className="text-primary font-bold">•</span>
                        <span>Led onboarding overhaul lifting self-serve activation from 31% to 54%.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-border/60">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-bold text-[10px] sm:text-xs text-ink">
                        Stripe · Senior Designer
                      </span>
                      <span className="font-mono text-[8px] sm:text-[9px] text-ink-subtle shrink-0">
                        2020–2023
                      </span>
                    </div>
                    <ul className="mt-1 space-y-1 text-[8.5px] sm:text-[10.5px] text-ink-muted leading-snug">
                      <li className="flex gap-1.5">
                        <span className="text-primary font-bold">•</span>
                        <span>Redesigned checkout analytics dashboard serving 120k+ merchant teams globally.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="pt-2 border-t border-border/60">
                <div className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-primary font-semibold mb-1">
                  Education
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[9.5px] sm:text-[11px] text-ink">
                    B.S. Human-Computer Interaction · CMU
                  </span>
                  <span className="font-mono text-[8px] sm:text-[9px] text-ink-subtle shrink-0">
                    2018
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
