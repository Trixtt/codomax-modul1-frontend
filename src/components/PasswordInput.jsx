import { useState } from 'react';

export default function PasswordInput({ label, id, value, onChange, error, placeholder = 'Enter your password' }) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;
  const ariaProps = error ? { 'aria-invalid': 'true', 'aria-describedby': errorId } : {};

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="font-display block text-[20px] font-semibold leading-[24px] text-[var(--color-gray-dark)]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full rounded-[8px] border bg-white px-4 py-3 pr-10 text-[16px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] ${error ? 'border-red-500 focus:border-red-500' : 'border-[var(--color-input-border)]'}`}
          {...ariaProps}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-1 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-[var(--color-gray-medium)] transition-opacity duration-200 hover:opacity-60"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {visible ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878l4.242 4.242M21 21l-3.122-3.122" />
            ) : (
              <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </>
            )}
          </svg>
        </button>
      </div>
      {error && <p id={errorId} className="text-[14px] text-red-500">{error}</p>}
    </div>
  );
}
