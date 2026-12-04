import { LogOut, User, ArrowUpRight, FileText } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const scrolledRef = useRef(false);

  // Passive scroll listener that only updates state when threshold crosses
  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 12;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setIsScrolled(next);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open & support Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  const navLinks = [
    { label: 'How it works', href: '/#how-it-works', isAnchor: true },
    { label: 'Templates', href: '/templates', isAnchor: false },
    { label: 'FAQ', href: '/#faq', isAnchor: true },
  ];

  const userInitials = (user?.name || user?.givenName || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const isActiveRoute = (href) => {
    if (href === '/templates') return location.pathname.startsWith('/templates');
    return false;
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ease-expo-out ${
          isScrolled
            ? 'bg-bg/85 backdrop-blur-md border-b border-border/80 shadow-[0_6px_24px_-12px_rgba(18,19,26,0.08)]'
            : 'bg-bg/95 border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
          >
            <div className="w-9 h-9 rounded-xl bg-ink text-white flex items-center justify-center shadow-sm group-hover:bg-primary transition-colors duration-300 ease-expo-out">
              <FileText className="w-4 h-4" strokeWidth={2} />
            </div>
            <span className="font-display font-bold text-xl text-ink tracking-tight">
              Resume<span className="text-primary">Flow</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 bg-surface/75 border border-border/80 rounded-full px-2 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            {navLinks.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-1.5 rounded-full text-sm font-medium text-ink-muted hover:text-ink hover:bg-bg/80 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    isActiveRoute(item.href)
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-bg/80'
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-full bg-surface hover:bg-surface-muted/60 transition-colors border border-border shadow-xs"
                  aria-expanded={showUserMenu}
                >
                  {user?.picture && !avatarError ? (
                    <img
                      src={user.picture}
                      alt={user.name || 'User profile'}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-7 h-7 rounded-full object-cover border border-border shrink-0"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {userInitials || <User className="w-3.5 h-3.5" />}
                    </div>
                  )}
                  <span className="font-semibold text-ink text-sm max-w-[130px] truncate">
                    {user?.givenName || user?.name}
                  </span>
                </button>

                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-60 bg-surface rounded-2xl shadow-ambient-hover border border-border overflow-hidden z-50">
                      <div className="p-4 border-b border-border/70">
                        <p className="font-semibold text-ink text-sm truncate">{user?.name}</p>
                        <p className="text-xs text-ink-muted truncate mt-0.5">{user?.email}</p>
                      </div>
                      <div className="p-1.5">
                        <Link
                          to="/builder"
                          className="block px-3.5 py-2 text-ink hover:bg-bg rounded-xl transition-colors text-sm font-medium"
                          onClick={() => setShowUserMenu(false)}
                        >
                          My Resumes
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3.5 py-2 text-primary hover:bg-primary-soft rounded-xl transition-colors text-sm font-medium"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-sm font-semibold text-ink hover:bg-surface border border-transparent hover:border-border transition-colors whitespace-nowrap"
                >
                  Log in
                </Link>
                <Link
                  to="/builder"
                  className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-primary transition-all duration-300 ease-expo-out active:scale-[0.98] shadow-sm whitespace-nowrap"
                >
                  <span>Start building</span>
                  <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Morphing Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden relative w-11 h-11 rounded-full bg-surface border border-border flex items-center justify-center text-ink active:scale-95 transition-transform"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            <span className="sr-only">Menu</span>
            <div className="w-4 h-3.5 relative flex flex-col justify-between">
              <span
                className={`block h-[1.75px] w-full bg-current rounded-full transition-transform duration-300 ease-expo-out origin-center ${
                  isOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.75px] w-full bg-current rounded-full transition-opacity duration-200 ${
                  isOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.75px] w-full bg-current rounded-full transition-transform duration-300 ease-expo-out origin-center ${
                  isOpen ? '-translate-y-[6px] -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile Full-Height Drawer */}
      <div
        className={`fixed inset-0 top-[68px] z-30 md:hidden transition-all duration-300 ease-expo-out ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className="absolute inset-0 bg-bg/95 backdrop-blur-xl px-5 py-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-2">
            {isAuthenticated && (
              <div className="flex items-center gap-3 p-4 bg-surface rounded-2xl border border-border mb-4">
                {user?.picture && !avatarError ? (
                  <img
                    src={user.picture}
                    alt={user.name || 'User profile'}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {userInitials || <User className="w-5 h-5" />}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink text-sm truncate">{user?.name}</p>
                  <p className="text-xs text-ink-muted truncate">{user?.email}</p>
                </div>
              </div>
            )}

            {navLinks.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-display font-semibold text-ink hover:bg-surface border border-transparent hover:border-border transition-colors min-h-[48px]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted" />
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-display font-semibold text-ink hover:bg-surface border border-transparent hover:border-border transition-colors min-h-[48px]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted" />
                </Link>
              )
            )}
          </div>

          <div className="pt-6 border-t border-border space-y-3 pb-6">
            {isAuthenticated ? (
              <>
                <Link
                  to="/builder"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-ink text-white font-semibold text-base min-h-[48px]"
                >
                  Open Resume Builder
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-border bg-surface text-primary font-semibold text-sm min-h-[44px]"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/builder"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-primary text-white font-semibold text-base shadow-primary-glow min-h-[48px]"
                >
                  <span>Start building free</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center py-3 rounded-full border border-border bg-surface text-ink font-semibold text-sm min-h-[44px]"
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
