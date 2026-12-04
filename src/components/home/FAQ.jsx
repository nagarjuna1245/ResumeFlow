import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { faqs } from '../../data/faqs';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="py-16 sm:py-24 bg-bg">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-primary mb-3">
              Questions
            </span>
            <h2 className="text-h2 font-display font-semibold text-ink">
              Frequently asked questions
            </h2>
            <p className="text-body-lg text-ink-muted mt-3 max-w-[38ch]">
              Clear answers on pricing, ATS compatibility, exports, and data privacy.
            </p>

            <div className="mt-7 p-5 rounded-2xl bg-surface border border-border inline-flex flex-col items-start gap-3">
              <div className="text-sm font-semibold text-ink">
                Ready to see it in action?
              </div>
              <Link
                to="/builder"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                <span>Open the resume editor</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right GPU-Smooth CSS Grid Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-surface border-ink/15 shadow-ambient'
                      : 'bg-surface/75 border-border hover:border-ink/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-display font-semibold text-ink text-base sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ease-expo-out ${
                        isOpen
                          ? 'rotate-180 bg-primary text-white'
                          : 'bg-bg text-ink-muted'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className="accordion-panel"
                    data-open={isOpen}
                  >
                    <div>
                      <div className="px-5 sm:px-6 pb-5 text-body text-ink-muted leading-relaxed border-t border-border/50 pt-3.5">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
