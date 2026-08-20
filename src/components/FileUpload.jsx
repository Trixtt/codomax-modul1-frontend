import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_WIDTH = 1200;
const QUALITY = 0.8;

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > MAX_WIDTH) {
        height = Math.round((height / width) * MAX_WIDTH);
        width = MAX_WIDTH;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(new File([blob], file.name, { type: 'image/jpeg' }));
          else reject(new Error('Compression failed'));
        },
        'image/jpeg',
        QUALITY
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    img.src = url;
  });
}

export default function FileUpload({ label, error, onChange, preview, onRemove }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const inputRef = useRef(null);
  const { getToken } = useAuth();

  const validate = (file) => {
    if (!ACCEPTED.includes(file.type)) {
      return 'Only JPEG, PNG, GIF, and WebP images are accepted.';
    }
    if (file.size > MAX_SIZE) {
      return `File is too large. Maximum size is 5 MB. Your file: ${formatSize(file.size)}.`;
    }
    return null;
  };

  const uploadToServer = async (file) => {
    setUploading(true);
    setUploadError('');
    try {
      const compressed = await compressImage(file);
      const formData = new FormData();
      formData.append('image', compressed);
      const token = getToken();
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      onChange(data.url, null);
    } catch (err) {
      setUploadError(err.message);
      onChange(null, err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleFile = (file) => {
    if (!file) return;
    const err = validate(file);
    if (err) {
      onChange(null, err);
      return;
    }
    uploadToServer(file);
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

  const displayError = error || uploadError;

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[14px] font-medium leading-[18px] text-[var(--color-gray-dark)]">
          {label}
        </label>
      )}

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
                Uploaded image
              </p>
              <p className="mt-0.5 text-[12px] text-[var(--color-gray-medium)]">
                {preview.startsWith('/uploads/') ? 'Saved to server' : 'Ready to publish'}
              </p>
              <button
                type="button"
                onClick={onRemove}
                disabled={uploading}
                className="mt-2 inline-flex min-h-[44px] items-center px-1 text-[13px] text-red-500 transition-colors duration-200 hover:text-red-700 disabled:opacity-50"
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
          onClick={() => !uploading && inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[8px] border-2 border-dashed py-8 transition-all duration-200 ${
            uploading ? 'pointer-events-none opacity-60' : ''
          } ${
            isDragging
              ? 'border-[var(--color-apple-blue)] bg-[var(--color-secondary-hover)]'
              : 'border-[var(--color-border-hover)] bg-[var(--color-surface)] hover:border-[var(--color-apple-blue)] hover:bg-white'
          }`}
        >
          {uploading ? (
            <>
              <svg className="mb-3 h-8 w-8 animate-spin text-[var(--color-apple-blue)]" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <p className="text-[15px] font-medium text-[var(--color-black-primary)]">Compressing and uploading...</p>
            </>
          ) : (
            <>
              <svg className="mb-3 h-8 w-8 text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <p className="text-[15px] font-medium text-[var(--color-black-primary)]">
                {isDragging ? 'Drop image here' : 'Tap to select an image'}
              </p>
              <p className="mt-1 text-[13px] text-[var(--color-gray-medium)]">
                JPEG, PNG, GIF, or WebP. Max 5 MB.
              </p>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        onChange={handleInputChange}
        className="hidden"
        aria-label="Upload image"
      />

      {displayError && <p className="text-[14px] text-red-500">{displayError}</p>}
    </div>
  );
}
