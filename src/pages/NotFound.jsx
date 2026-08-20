import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found - BlogApp');
  return (
    <div className="hero-gradient flex min-h-[60vh] flex-col items-center justify-center px-4 py-[52px] text-center">
      <p className="font-display text-[80px] font-semibold leading-none tracking-[-0.04em] text-[var(--color-border)] sm:text-[120px] md:text-[160px]">
        404
      </p>
      <h1 className="mt-2 font-display text-[28px] font-semibold leading-[34px] text-[var(--color-black-primary)]">
        This page went on vacation.
      </h1>
      <p className="mt-3 text-[17px] leading-[28px] text-[var(--color-gray-medium)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[44px] items-center rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-2.5 text-[14px] font-medium leading-[18px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70"
      >
        Go to Home
      </Link>
    </div>
  );
}
