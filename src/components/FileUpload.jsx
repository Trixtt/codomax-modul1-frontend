import { useState, useRef } from 'react';

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function FileUpload({ label, error, onChange, preview, onRemove }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const validate = (file) => {
    if (!ACCEPTED.includes(file.type)) {
      return 'Only JPEG, PNG, GIF, and WebP images are accepted.';
    }
    if (file.size > MAX_SIZE) {
      return `File is too large. Maximum size is 5 MB. Your file: ${formatSize(file.size)}.`;
    }
    return null;
  };

  const handleFile = (file) => {
    if (!file) return;
    const err = validate(file);
    if (err) {
      onChange(null, err);
      return;
    }
    const url = URL.createObjectURL(file);
    onChange(file, null, url);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="font-display block text-[20px] font-semibold leading-[24px] text-[var(--color-gray-dark)]">
        {label}
      </label>

      {preview ? (
        <div className="rounded-[8px] border border-[var(--color-border)] bg-white p-3">
          <div className="flex items-start gap-3">
            <img
              src={preview}
              alt="Upload preview"
              className="h-20 w-20 rounded-[8px] object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="truncate text-[14px] font-medium text-[var(--color-black-primary)]">
                {preview && 'Uploaded image'}
              </p>
              <p className="mt-0.5 text-[12px] text-[var(--color-gray-medium)]">
                Ready to publish
              </p>
              <button
                type="button"
                onClick={onRemove}
                className="mt-2 min-h-[32px] text-[13px] text-red-500 transition-colors duration-200 hover:text-red-700"
              >
                Remove image
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[8px] border-2 border-dashed py-8 transition-all duration-200 ${
            isDragging
              ? 'border-[var(--color-apple-blue)] bg-[var(--color-secondary-hover)]'
              : 'border-[var(--color-border-hover)] bg-[var(--color-surface)] hover:border-[var(--color-apple-blue)] hover:bg-white'
          }`}
        >
          <svg className="mb-3 h-8 w-8 text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <p className="text-[15px] font-medium text-[var(--color-black-primary)]">
            {isDragging ? 'Drop image here' : 'Drop image here or click to browse'}
          </p>
          <p className="mt-1 text-[13px] text-[var(--color-gray-medium)]">
            JPEG, PNG, GIF, or WebP. Max 5 MB.
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        onChange={handleInputChange}
        className="hidden"
        aria-label="Upload featured image"
      />

      {error && <p className="text-[14px] text-red-500">{error}</p>}
    </div>
  );
}
