import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';
import { FileText, CheckCircle2, Zap, ShieldCheck, ArrowUpRight } from 'lucide-react';

function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSuccess = (credentialResponse) => {
    try {
      setError('');
      login(credentialResponse);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Please try again.');
      console.error('Login error:', err);
    }
  };

  const handleError = () => {
    setError('Sign in failed. Please check if popups are blocked and try again.');
  };

  return (
    <div className="min-h-[100dvh] bg-bg bg-paper-dots text-ink flex items-center justify-center px-4 sm:px-6 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Branding */}
        <div className="hidden lg:block lg:col-span-6 space-y-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-6 group">
              <div className="w-10 h-10 bg-ink group-hover:bg-primary transition-colors rounded-xl flex items-center justify-center text-white">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-bold text-ink tracking-tight">
                Resume<span className="text-primary">Flow</span>
              </span>
            </Link>
            <h1 className="text-h2 font-display font-semibold text-ink">
              Save and sync your resumes across devices
            </h1>
            <p className="text-body-lg text-ink-muted mt-3 max-w-[42ch]">
              Sign in with Google to keep your drafts synced, or continue immediately as a guest.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: CheckCircle2,
                title: '60+ ATS-verified templates',
                desc: 'Switch layouts anytime without retyping your history.',
              },
              {
                icon: Zap,
                title: 'Instant vector PDF export',
                desc: 'Unlimited downloads with zero watermarks or paywalls.',
              },
              {
                icon: ShieldCheck,
                title: 'Privacy by design',
                desc: 'Your data stays encrypted and under your control.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 bg-surface border border-border rounded-xl flex items-center justify-center shrink-0 shadow-bezel">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-sm text-ink">
                      {item.title}
                    </h2>
                    <p className="text-sm text-ink-muted mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Login Card */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="bezel-outer shadow-ambient-hover">
            <div className="bezel-inner p-7 sm:p-10 border border-border/60">
              {/* Mobile Logo */}
              <div className="lg:hidden mb-7 text-center">
                <Link to="/" className="inline-flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-ink rounded-xl flex items-center justify-center text-white">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className="font-display text-xl font-bold text-ink tracking-tight">
                    Resume<span className="text-primary">Flow</span>
                  </span>
                </Link>
              </div>

              <div className="text-center mb-7">
                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-ink">
                  Welcome back
                </h2>
                <p className="text-sm text-ink-muted mt-1.5">
                  Sign in to continue building your resume
                </p>
              </div>

              {error && (
                <div className="mb-5 p-3.5 bg-primary-soft border border-primary/25 rounded-xl">
                  <p className="text-xs sm:text-sm text-primary text-center font-medium">
                    {error}
                  </p>
                </div>
              )}

              <div className="flex justify-center mb-6">
                <GoogleLogin
                  onSuccess={handleSuccess}
                  onError={handleError}
                  useOneTap
                  theme="outline"
                  size="large"
                  width="100%"
                  text="continue_with"
                  shape="pill"
                />
              </div>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-surface text-ink-subtle uppercase font-mono tracking-wider">
                    or
                  </span>
                </div>
              </div>

              <Link
                to="/builder"
                className="group w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-bg border border-border text-ink font-semibold text-sm hover:border-ink/30 transition-colors min-h-[48px]"
              >
                <span>Continue as guest</span>
                <span className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              <p className="mt-6 text-xs text-ink-muted text-center">
                By continuing, you agree to our{' '}
                <a href="/#faq" className="text-primary hover:underline font-medium">
                  Terms
                </a>{' '}
                and{' '}
                <a href="/#faq" className="text-primary hover:underline font-medium">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
