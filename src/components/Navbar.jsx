import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);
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

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isDropdownOpen]);

  const initials = user ? user.name.split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '';

  const handleLogout = (closeMobileMenu = false) => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logout();
      navigate('/');
      setIsLoggingOut(false);
      setIsDropdownOpen(false);
      if (closeMobileMenu) closeMenu();
    }, 300);
  };

  const dropdownMenu = (
    <div className="nav-dropdown absolute right-0 top-full mt-2 w-[220px] rounded-[12px] border border-[var(--color-border)] bg-white py-2 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
      <div className="px-4 py-3">
        <p className="text-[14px] font-semibold text-[var(--color-black-primary)]">{user?.name}</p>
        <p className="mt-0.5 text-[12px] text-[var(--color-gray-medium)] truncate">{user?.email}</p>
      </div>
      <div className="h-px bg-[var(--color-border)]" />
      <Link
        to="/dashboard"
        onClick={() => setIsDropdownOpen(false)}
        className="flex min-h-[40px] items-center gap-3 px-4 py-2.5 text-[14px] text-[var(--color-gray-dark)] transition-colors duration-150 hover:bg-[var(--color-surface)]"
      >
        <svg className="h-[16px] w-[16px] text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
        Dashboard
      </Link>
      <Link
        to="/create"
        onClick={() => setIsDropdownOpen(false)}
        className="flex min-h-[40px] items-center gap-3 px-4 py-2.5 text-[14px] text-[var(--color-gray-dark)] transition-colors duration-150 hover:bg-[var(--color-surface)]"
      >
        <svg className="h-[16px] w-[16px] text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
        Write
      </Link>
      <div className="h-px bg-[var(--color-border)]" />
      <button
        onClick={() => handleLogout(false)}
        disabled={isLoggingOut}
        className="flex w-full min-h-[40px] items-center gap-3 px-4 py-2.5 text-[14px] text-red-500 transition-colors duration-150 hover:bg-red-50 disabled:opacity-50"
      >
        <svg className="h-[16px] w-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
        </svg>
        {isLoggingOut ? 'Signing out...' : 'Sign out'}
      </button>
    </div>
  );

  return (
    <>
      <nav
        className={`sticky top-0 z-50 border-b bg-[rgba(255,255,255,0.85)] backdrop-blur transition-all duration-300 ${scrolled ? 'border-transparent nav-scroll-shadow' : 'border-[var(--color-border)]'} ${isLoggingOut ? 'navbar-logging-out' : ''}`}
      >
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8 xl:px-10">
          <Link to="/" className="shrink-0 text-[19px] tracking-[-0.01em] text-[var(--color-black-primary)]">
            <span className="font-semibold">Blog</span>
            <span className="font-light">App</span>
          </Link>

          <div className="hidden flex-1 justify-center md:flex">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative flex min-h-[44px] items-center px-3 py-1 text-[15px] font-medium leading-[20px] transition-colors duration-200 ${
                    location.pathname === link.to
                      ? 'text-[var(--color-black-primary)]'
                      : 'text-[var(--color-gray-medium)] hover:text-[var(--color-black-primary)]'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute -bottom-[3px] left-3 right-3 h-[2px] rounded-full bg-[var(--color-black-primary)]"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2.5 rounded-[8px] px-2 py-1 transition-colors duration-200 hover:bg-[var(--color-surface)]"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[var(--color-black-primary)] text-[12px] font-semibold leading-none text-white transition-transform duration-200 hover:scale-105">
                    {initials}
                  </div>
                  <span className="text-[14px] font-medium text-[var(--color-black-primary)]">{user.name}</span>
                  <svg className={`h-[14px] w-[14px] text-[var(--color-gray-medium)] transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isDropdownOpen && dropdownMenu}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex min-h-[44px] items-center px-3 py-1 text-[15px] font-medium text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-black-primary)]"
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
        className={`slide-panel-enter fixed right-0 top-0 z-50 h-full w-[280px] bg-white md:hidden ${isOpen ? 'slide-panel-enter-open' : ''}`}
        style={{ boxShadow: isOpen ? '0 8px 32px rgba(0,0,0,0.12)' : 'none' }}
      >
        <div className="flex h-[56px] items-center justify-between border-b border-[var(--color-border)] px-5">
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

        <div className={`flex flex-col px-5 pt-4 transition-opacity duration-300 ${isLoggingOut ? 'opacity-0' : 'opacity-100'}`}>
          {navLinks.map((link, i) => (
            <motion.div
              key={link.to}
              initial={{ opacity: 0, x: 24 }}
              animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
              transition={{ delay: isOpen ? 0.06 * i + 0.05 : 0, duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                to={link.to}
                onClick={closeMenu}
                className={`flex min-h-[44px] items-center py-3 text-[17px] font-medium transition-colors duration-200 ${
                  location.pathname === link.to
                    ? 'text-[var(--color-black-primary)]'
                    : 'text-[var(--color-gray-medium)] hover:text-[var(--color-black-primary)]'
                }`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}

          <div className="my-4 h-px bg-[var(--color-border)]" />

          {user ? (
            <>
              <div className="flex items-center gap-3 py-3">
                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[var(--color-black-primary)] text-[13px] font-semibold text-white">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium text-[var(--color-black-primary)]">{user.name}</p>
                  <p className="truncate text-[12px] text-[var(--color-gray-medium)]">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => handleLogout(true)}
                disabled={isLoggingOut}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] border border-red-200 bg-red-50 py-2.5 text-center text-[14px] font-medium text-red-500 transition-all duration-200 hover:bg-red-100 disabled:opacity-50"
              >
                <svg className="h-[16px] w-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
                {isLoggingOut ? 'Signing out...' : 'Sign out'}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex min-h-[44px] items-center py-3 text-[17px] font-medium text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-black-primary)]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--color-black-primary)] py-2.5 text-center text-[14px] font-medium text-white transition-opacity duration-200 hover:opacity-80"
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
