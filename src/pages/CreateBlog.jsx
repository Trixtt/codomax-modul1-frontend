import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/blogs';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import FileUpload from '../components/FileUpload';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function CreateBlog() {
  useDocumentTitle('Create new post - BlogApp');
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const [form, setForm] = useState({ title: '', category: '', content: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageError, setImageError] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.category) errs.category = 'Please select a category';
    if (!form.content.trim()) {
      errs.content = 'Content is required';
    } else if (form.content.trim().length < 20) {
      errs.content = 'Content must be at least 20 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleImageChange = (file, error, preview) => {
    setImageError(error || '');
    if (error) {
      setImagePreview(null);
      return;
    }
    setImagePreview(preview);
  };

  const handleImageRemove = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setImageError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setErrors({});
    try {
      const token = getToken();
      const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.title,
          category: form.category,
          content: form.content,
          excerpt: form.content.slice(0, 120),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.message });
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = [
    { value: '', label: 'Select category', disabled: true },
    ...categories.filter((c) => c !== 'All').map((cat) => ({ value: cat, label: cat })),
  ];

  const previewContent = (
    <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-[var(--color-gray-dark)]">Live Preview</h3>
      {imagePreview && (
        <img src={imagePreview} alt="Preview" className="mb-4 h-44 w-full rounded-[8px] object-cover" />
      )}
      {form.category && (
        <span className="mb-2 inline-block rounded-[8px] bg-white px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
          {form.category}
        </span>
      )}
      <h4 className="font-display text-[22px] font-semibold leading-[26px] text-[var(--color-black-primary)]">
        {form.title || 'Your blog title'}
      </h4>
      <p className="mt-2 text-[15px] leading-[24px] text-[var(--color-gray-medium)]">
        {form.content || 'Your content will appear here as you type...'}
      </p>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
      <div className="mb-10">
        <h1 className="font-display text-[34px] font-semibold leading-[50px] text-[var(--color-black-primary)]">Create New Post</h1>
        <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">Write and share your story.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-[8px] border border-[var(--color-border)] bg-white p-6">
          <FormInput
            label="Title"
            id="title"
            placeholder="Enter blog title"
            value={form.title}
            onChange={handleChange}
            error={errors.title}
          />

          <FormInput
            as="select"
            label="Category"
            id="category"
            value={form.category}
            onChange={handleChange}
            error={errors.category}
            options={categoryOptions}
          />

          <FileUpload
            label="Featured Image"
            error={imageError}
            onChange={handleImageChange}
            preview={imagePreview}
            onRemove={handleImageRemove}
          />

          <FormInput
            as="textarea"
            label="Content"
            id="content"
            placeholder="Write your blog content here..."
            value={form.content}
            onChange={handleChange}
            error={errors.content}
          />
          <div className="-mt-2 text-right text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
            {form.content.length} characters
          </div>

          {errors.general && (
            <p className="text-[14px] leading-[18px] text-red-500">{errors.general}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-2 text-[14px] font-medium leading-[18px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70 disabled:cursor-not-allowed disabled:opacity-[0.36] sm:w-auto"
            >
              {loading && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {loading ? 'Publishing...' : 'Publish Blog'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="min-h-[44px] rounded-[8px] border border-[var(--color-apple-blue)] bg-transparent px-[15px] py-2 text-[14px] font-medium leading-[18px] text-[var(--color-apple-blue)] transition-colors duration-200 hover:bg-[var(--color-secondary-hover)] active:bg-[var(--color-secondary-active)] sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="hidden lg:block">
          <div className="sticky top-20">
            {previewContent}
          </div>
        </div>

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="mb-4 min-h-[44px] w-full rounded-[8px] border border-[var(--color-border)] px-4 py-2.5 text-[14px] leading-[18px] text-[var(--color-gray-dark)] transition-colors duration-200 hover:bg-[var(--color-surface)]"
          >
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </button>
          {showPreview && previewContent}
        </div>
      </div>
    </div>
  );
}
