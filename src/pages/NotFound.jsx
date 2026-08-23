import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found - BlogApp');
  return (
    <div className="hero-gradient relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-4 py-[52px] text-center">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="ambient-blob ambient-blob-a w-[300px]! h-[300px]!" />
        <div className="ambient-blob ambient-blob-b w-[260px]! h-[260px]!" />
      </div>
      <motion.p
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="float-slow relative font-display text-[80px] font-semibold leading-none tracking-[-0.04em] sm:text-[120px] md:text-[160px]"
      >
        <span className="gradient-text">404</span>
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative mt-2 font-display text-[28px] font-semibold leading-[34px] text-[var(--color-black-primary)]"
      >
        This page went on vacation.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative mt-3 text-[17px] leading-[28px] text-[var(--color-gray-medium)]"
      >
        The page you are looking for does not exist or has been moved.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative mt-8"
      >
        <Link
          to="/"
          className="btn-shine inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-2.5 text-[14px] font-medium leading-[18px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_8px_22px_rgba(29,29,31,0.2)] active:translate-y-0 active:opacity-80"
        >
          Go to Home
          <svg className="read-arrow h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </motion.div>
    </div>
  );
}
