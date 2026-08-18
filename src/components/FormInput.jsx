export default function FormInput({ label, id, type = 'text', as, error, children, options, ...props }) {
  const errorId = `${id}-error`;
  const inputClasses = `w-full rounded-[8px] border bg-white px-4 py-3 text-[16px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] ${error ? 'border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]' : 'border-[var(--color-input-border)]'}`;
  const ariaProps = error ? { 'aria-invalid': 'true', 'aria-describedby': errorId } : {};

  const renderField = () => {
    if (as === 'select') {
      return (
        <div className="relative">
          <select
            id={id}
            name={id}
            className={`${inputClasses} appearance-none pr-10 ${!props.value ? 'text-[var(--color-placeholder)]' : ''}`}
            {...ariaProps}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <svg className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      );
    }

    if (as === 'textarea') {
      return (
        <textarea
          id={id}
          name={id}
          rows={8}
          className={`${inputClasses} resize-y`}
          {...ariaProps}
          {...props}
        />
      );
    }

    return (
      <input
        id={id}
        name={id}
        type={type}
        className={inputClasses}
        {...ariaProps}
        {...props}
      />
    );
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="font-display block text-[20px] font-semibold leading-[24px] text-[var(--color-gray-dark)]">
        {label}
      </label>
      <div className="relative">
        {renderField()}
        {children}
      </div>
      {error && (
        <p id={errorId} className="text-[14px] text-red-500">{error}</p>
      )}
    </div>
  );
}
