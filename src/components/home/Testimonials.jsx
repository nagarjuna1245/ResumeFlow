import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const featuredTestimonial = {
  initials: 'MR',
  name: 'Maya Ramirez',
  role: 'Staff Product Designer at Figma',
  avatarBg: 'bg-primary text-white',
  quote:
    '“ResumeFlow made updating my resume effortless. The typographic rhythm and clean vector export helped me land four final-round loops within three weeks.”',
};

const supportingTestimonials = [
  {
    initials: 'DK',
    name: 'David Kim',
    role: 'Senior Backend Engineer at Stripe',
    avatarBg: 'bg-ink text-white',
    quote:
      '“Most builders clutter resumes with nested tables that ATS scanners reject. ResumeFlow parsed cleanly across Greenhouse and Lever on the first try.”',
  },
  {
    initials: 'ES',
    name: 'Elena Sato',
    role: 'Growth Marketing Lead at Notion',
    avatarBg: 'bg-[#0F766E] text-white',
    quote:
      '“I imported an outdated Word file and exported a crisp two-column resume in under ten minutes. No paywall surprise at checkout either.”',
  },
];

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-[#D97706]" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-current" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="about"
      aria-label="Customer Testimonials"
      className="py-16 sm:py-24 bg-bg"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-h2 font-display font-semibold text-ink">
              Trusted by over 4 million job seekers worldwide
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface border border-border self-start md:self-auto">
            <FiveStars />
            <span className="text-xs font-semibold text-ink tabular-nums">
              4.8 / 5 average rating
            </span>
          </div>
        </div>

        {/* Asymmetric 1 + 2 Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Featured Spotlight */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-6 bezel-outer flex"
          >
            <div className="bezel-inner p-7 sm:p-9 border border-border/50 flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <FiveStars />
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Verified Hire
                </span>
              </div>

              <p className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                {featuredTestimonial.quote}
              </p>

              <div className="flex items-center gap-3.5 pt-5 border-t border-border/70">
                <div
                  className={`w-11 h-11 rounded-xl ${featuredTestimonial.avatarBg} flex items-center justify-center font-display font-semibold text-sm shrink-0`}
                >
                  {featuredTestimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-ink text-sm">
                    {featuredTestimonial.name}
                  </div>
                  <div className="text-xs text-ink-muted">
                    {featuredTestimonial.role}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Supporting Pair */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
            {supportingTestimonials.map((item, idx) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 * (idx + 1),
                  ease: [0.32, 0.72, 0, 1],
                }}
                className="bg-surface rounded-3xl border border-border p-6 sm:p-7 shadow-bezel flex flex-col justify-between gap-6"
              >
                <p className="text-body text-ink leading-relaxed">
                  {item.quote}
                </p>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-border/60">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl ${item.avatarBg} flex items-center justify-center font-display font-semibold text-xs shrink-0`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-ink text-sm truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-ink-muted truncate">
                        {item.role}
                      </div>
                    </div>
                  </div>
                  <FiveStars />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
