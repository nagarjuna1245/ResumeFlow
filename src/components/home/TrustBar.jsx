export default function TrustBar() {
  const companies = [
    {
      name: 'Stripe',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M4 7.5L20 4v4.5L4 12V7.5zm0 7L20 11v4.5L4 19v-4.5z" />
        </svg>
      ),
    },
    {
      name: 'Linear',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fillOpacity="0.18" />
          <path d="M5.5 13.5l5 5M4.5 9.5l10 10M8.5 5.5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'Figma',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <rect x="6" y="3" width="6" height="6" rx="3" />
          <rect x="12" y="3" width="6" height="6" rx="3" fillOpacity="0.6" />
          <rect x="6" y="9" width="6" height="6" rx="3" fillOpacity="0.8" />
          <circle cx="15" cy="12" r="3" />
          <rect x="6" y="15" width="6" height="6" rx="3" fillOpacity="0.7" />
        </svg>
      ),
    },
    {
      name: 'Vercel',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 4l9 16H3L12 4z" />
        </svg>
      ),
    },
    {
      name: 'Notion',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 16V8l7 8V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    },
    {
      name: 'Airbnb',
      mark: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 3.5c-2.8 4.4-5.5 8.5-5.5 11.3A5.5 5.5 0 0 0 12 20a5.5 5.5 0 0 0 5.5-5.2c0-2.8-2.7-6.9-5.5-11.3zm0 13.5a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      aria-label="Companies hiring our users"
      className="py-7 sm:py-9 border-y border-border/80 bg-surface/50"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-ink-muted text-center lg:text-left shrink-0">
            Candidates hired by teams at
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-7 gap-y-3 sm:gap-x-10">
            {companies.map((company) => (
              <div
                key={company.name}
                className="inline-flex items-center gap-2 text-ink/55 hover:text-ink transition-colors duration-200 select-none"
              >
                {company.mark}
                <span className="font-display font-semibold text-base sm:text-lg tracking-tight">
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
