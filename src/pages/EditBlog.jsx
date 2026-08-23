import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { categories } from '../data/blogs';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import FileUpload from '../components/FileUpload';
import BlockEditor from '../components/BlockEditor';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { sanitizeRichText, stripRichText } from '../utils/richText';

const makeId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

const withIds = (list) =>
  list.map((b) => ({ ...b, id: b.id || makeId() }));

export default function EditBlog() {
  const { id } = useParams();
  useDocumentTitle('Edit post - BlogApp');
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const [form, setForm] = useState({ title: '', category: '', image: '' });
  const [blocks, setBlocks] = useState([{ id: makeId(), type: 'text', content: '' }]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/blogs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Blog not found');
        return res.json();
      })
      .then((data) => {
        if (!cancelled && data.blog) {
          const b = data.blog;
          setForm({ title: b.title, category: b.category, image: b.image || '' });
          setBlocks(
            Array.isArray(b.content) && b.content.length > 0
              ? withIds(b.content)
              : [{ id: makeId(), type: 'text', content: b.content || '' }]
          );
        }
      })
      .catch((err) => {
        if (!cancelled) setErrors({ general: err.message });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.category) errs.category = 'Please select a category';
    const hasContent = blocks.some((b) => b.type === 'text' && stripRichText(b.content));
    if (!hasContent) errs.blocks = 'Add at least one text block with content';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSaving(true);
    setErrors({});
    try {
      const token = getToken();
      const res = await fetch(`/api/blogs/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.title,
          category: form.category,
          content: blocks.filter((b) => b.type === 'text' || (b.type === 'image' && b.url)),
          image: form.image || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      navigate(`/blog/${id}`);
    } catch (err) {
      setErrors({ general: err.message });
    } finally {
      setSaving(false);
    }
  };

  const categoryOptions = [
    { value: '', label: 'Select category', disabled: true },
    ...categories.filter((c) => c !== 'All').map((cat) => ({ value: cat, label: cat })),
  ];

  const previewBlocks = blocks.filter((b) => b.type === 'text' || (b.type === 'image' && b.url));

  const previewContent = (
    <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-[var(--color-gray-dark)]">Live Preview</h3>
      {form.image && (
        <img src={form.image} alt="Cover preview" className="mb-4 h-44 w-full rounded-[8px] object-cover" />
      )}
      {form.category && (
        <span className="mb-2 inline-block rounded-[8px] bg-white px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
          {form.category}
        </span>
      )}
      <h4 className="font-display text-[22px] font-semibold leading-[26px] text-[var(--color-black-primary)]">
        {form.title || 'Your blog title'}
      </h4>
      <div className="mt-3 space-y-3">
        {previewBlocks.map((block, i) => (
          block.type === 'text' ? (
            stripRichText(block.content) ? (
              <div
                key={block.id || i}
                className="rich-text-preview rich-text-content text-[14px] leading-[22px] text-[var(--color-gray-medium)]"
                dangerouslySetInnerHTML={{ __html: sanitizeRichText(block.content) }}
              />
            ) : (
              <p key={block.id || i} className="text-[14px] leading-[22px] italic text-[var(--color-placeholder)]">
                Empty text block...
              </p>
            )
          ) : (
            <img key={block.id || i} src={block.url} alt={block.caption || ''} className="w-full rounded-[8px] object-cover" style={{ maxHeight: 160 }} />
          )
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
        <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">Loading...</p>
      </div>
    );
  }

  if (!form.title && errors.general) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
        <h1 className="font-display text-[34px] font-semibold leading-[50px] text-[var(--color-black-primary)]">Post not found</h1>
        <p className="mt-2 text-[17px] leading-[41px] text-[var(--color-gray-medium)]">{errors.general}</p>
        <button onClick={() => navigate('/')} className="mt-4 text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
          Back to home
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
      <div className="mb-10">
        <h1 className="font-display text-[34px] font-semibold leading-[50px] text-[var(--color-black-primary)]">Edit Post</h1>
        <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">Update your blog post.</p>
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
            label="Cover Image"
            preview={form.image}
            onChange={(url) => setForm({ ...form, image: url || '' })}
            onRemove={() => setForm({ ...form, image: '' })}
          />

          <BlockEditor blocks={blocks} onChange={setBlocks} />
          {errors.blocks && (
            <p className="text-[14px] leading-[18px] text-red-500">{errors.blocks}</p>
          )}

          {errors.general && (
            <p className="text-[14px] leading-[18px] text-red-500">{errors.general}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-black-primary)] px-[15px] py-2 text-[14px] font-medium leading-[18px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70 disabled:cursor-not-allowed disabled:opacity-[0.36] sm:w-auto"
            >
              {saving && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {saving ? 'Saving...' : 'Save Changes'}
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
