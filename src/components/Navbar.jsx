import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
];

const privateLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/create', label: 'Write' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const navLinks = user ? privateLinks : publicLinks;

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeMenu]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const initials = user ? user.name.split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '';

  return (
    <>
      <nav className={`sticky top-0 z-50 h-[52px] border-b bg-[rgba(255,255,255,0.85)] backdrop-blur transition-shadow duration-200 ${scrolled ? 'border-transparent nav-scroll-shadow' : 'border-[var(--color-border)]'}`}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8 xl:px-10">
          <Link to="/" className="text-[19px] tracking-[-0.01em] text-[var(--color-black-primary)]">
            <span className="font-semibold">Blog</span>
            <span className="font-light">App</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative min-h-[44px] px-3 py-1 text-[15px] font-medium leading-[20px] transition-colors duration-200 ${
                  location.pathname === link.to
                    ? 'text-[var(--color-black-primary)]'
                    : 'text-[var(--color-gray-medium)] hover:text-[var(--color-black-primary)]'
                }`}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span className="absolute -bottom-[17px] left-3 right-3 h-[2px] rounded-full bg-[var(--color-black-primary)]" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[var(--color-black-primary)] text-[12px] font-semibold leading-none text-white">
                    {initials}
                  </div>
                  <span className="text-[14px] font-medium text-[var(--color-black-primary)]">{user.name}</span>
                </div>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="rounded-[8px] border border-[var(--color-border)] bg-white px-[13px] py-1.5 text-[14px] font-medium leading-[18px] text-[var(--color-black-primary)] transition-all duration-200 hover:border-[var(--color-border-hover)]"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="min-h-[44px] px-3 py-1 text-[15px] font-medium text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-black-primary)]"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-1.5 text-[14px] font-medium leading-[18px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-[44px] w-[44px] items-center justify-center text-[var(--color-black-primary)] transition-opacity duration-200 hover:opacity-60 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg className="h-[20px] w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        className={`backdrop-enter fixed inset-0 z-50 bg-black/30 md:hidden ${isOpen ? 'backdrop-enter-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`slide-panel-enter fixed right-0 top-0 z-50 h-full w-[280px] bg-white shadow-[var(--color-black-primary)] md:hidden ${isOpen ? 'slide-panel-enter-open' : ''}`}
        style={{ boxShadow: isOpen ? '0 8px 32px rgba(0,0,0,0.12)' : 'none' }}
      >
        <div className="flex h-[52px] items-center justify-between border-b border-[var(--color-border)] px-5">
          <Link to="/" onClick={closeMenu} className="text-[19px] tracking-[-0.01em] text-[var(--color-black-primary)]">
            <span className="font-semibold">Blog</span>
            <span className="font-light">App</span>
          </Link>
          <button
            onClick={closeMenu}
            className="flex h-[44px] w-[44px] items-center justify-center text-[var(--color-black-primary)]"
            aria-label="Close menu"
          >
            <svg className="h-[20px] w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col px-5 pt-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={`min-h-[44px] py-3 text-[17px] font-medium transition-colors duration-200 ${
                location.pathname === link.to
                  ? 'text-[var(--color-black-primary)]'
                  : 'text-[var(--color-gray-medium)] hover:text-[var(--color-black-primary)]'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="my-4 h-px bg-[var(--color-border)]" />

          {user ? (
            <>
              <div className="flex items-center gap-3 py-3">
                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[var(--color-black-primary)] text-[13px] font-semibold text-white">
                  {initials}
                </div>
                <span className="text-[15px] font-medium text-[var(--color-black-primary)]">{user.name}</span>
              </div>
              <button
                onClick={() => { logout(); navigate('/'); closeMenu(); }}
                className="mt-2 min-h-[44px] rounded-[8px] border border-[var(--color-border)] bg-white py-2.5 text-center text-[14px] font-medium text-[var(--color-black-primary)] transition-all duration-200 hover:border-[var(--color-border-hover)]"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={closeMenu}
                className="min-h-[44px] py-3 text-[17px] font-medium text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-black-primary)]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                className="mt-2 min-h-[44px] rounded-[8px] bg-[var(--color-black-primary)] py-2.5 text-center text-[14px] font-medium text-white transition-opacity duration-200 hover:opacity-80"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
