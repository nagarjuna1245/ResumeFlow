import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

function LinkedinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 4l11.7 16h4.3l-11.7-16z" />
      <path d="M4 20l6.8-6.8m2.4-2.4L20 4" />
    </svg>
  );
}

function YoutubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 py-14 sm:py-16 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group" aria-label="ResumeFlow Home">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center">
                <FileText className="w-4 h-4" strokeWidth={2} />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">
                Resume<span className="text-primary">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">
              Build a job-winning, ATS-friendly resume in minutes. Free forever, no watermark, no hidden paywalls.
            </p>
          </div>

          {/* Product */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-white mb-4">
              Product
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/builder" className="hover:text-white transition-colors">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link to="/templates" className="hover:text-white transition-colors">
                  Resume Templates
                </Link>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-white transition-colors">
                  Free Plan
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-white mb-4">
              Resources
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-white mb-4">
              Legal &amp; Trust
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  GDPR Compliance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/55">
            &copy; 2026 ResumeFlow, Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-3 text-white/70">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center hover:text-white transition-colors"
              aria-label="ResumeFlow on LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center hover:text-white transition-colors"
              aria-label="ResumeFlow on X"
            >
              <XIcon className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center hover:text-white transition-colors"
              aria-label="ResumeFlow on YouTube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
