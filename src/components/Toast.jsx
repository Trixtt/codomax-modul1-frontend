import { useState, useEffect } from 'react';
import { subscribe } from '../lib/toast';

export default function Toast() {
  const [toast, setToast] = useState(null);

  useEffect(() => subscribe(setToast), []);

  if (!toast) return null;

  const colors = {
    success: 'bg-[var(--color-black-primary)] text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-[var(--color-apple-blue)] text-white',
  };

  return (
    <div className="toast-enter fixed bottom-4 right-4 z-[100] sm:bottom-6 sm:right-6">
      <div className={`flex max-w-[calc(100vw-32px)] items-center gap-3 rounded-[8px] px-4 py-3 text-[14px] font-medium leading-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.12)] ${colors[toast.type] || colors.success}`}>
        <span>{toast.message}</span>
        <button onClick={() => setToast(null)} className="ml-1 shrink-0 opacity-70 transition-opacity hover:opacity-100" aria-label="Dismiss">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
