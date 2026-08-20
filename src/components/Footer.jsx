import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative content-visibility-auto">
      <div className="footer-gradient-top h-16" />
      <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col items-center text-center">
            <Link to="/" className="font-display text-[20px] font-semibold text-[var(--color-black-primary)]">
              BlogApp
            </Link>
            <p className="mt-2 text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
              A place to write, read, and share.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <Link to="/" className="inline-flex min-h-[44px] items-center px-3 py-2 text-[14px] leading-[18px] text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-apple-blue)]">
                Home
              </Link>
              <Link to="/dashboard" className="inline-flex min-h-[44px] items-center px-3 py-2 text-[14px] leading-[18px] text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-apple-blue)]">
                Dashboard
              </Link>
              <Link to="/create" className="inline-flex min-h-[44px] items-center px-3 py-2 text-[14px] leading-[18px] text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-apple-blue)]">
                Create
              </Link>
              <Link to="/login" className="inline-flex min-h-[44px] items-center px-3 py-2 text-[14px] leading-[18px] text-[var(--color-gray-medium)] transition-colors duration-200 hover:text-[var(--color-apple-blue)]">
                Login
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center text-[12px] leading-[16px] text-[var(--color-placeholder)]">
            &copy; {new Date().getFullYear()} BlogApp.
          </div>
        </div>
      </div>
    </footer>
  );
}
