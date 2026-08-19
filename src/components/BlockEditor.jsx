export default function BlockEditor({ blocks, onChange }) {
  const addBlock = (type, afterIndex) => {
    const newBlock = type === 'text'
      ? { type: 'text', content: '' }
      : { type: 'image', url: '', caption: '' };
    const updated = [...blocks];
    updated.splice(afterIndex + 1, 0, newBlock);
    onChange(updated);
  };

  const updateBlock = (index, field, value) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeBlock = (index) => {
    if (blocks.length <= 1) return;
    onChange(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= blocks.length) return;
    const updated = [...blocks];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <label className="block text-[14px] font-medium leading-[18px] text-[var(--color-gray-dark)]">Content</label>
      {blocks.map((block, i) => (
        <div key={i} className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--color-gray-medium)]">
              {block.type === 'text' ? 'Text Block' : 'Image Block'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveBlock(i, -1)}
                disabled={i === 0}
                className="flex h-[28px] w-[28px] items-center justify-center rounded text-[var(--color-gray-medium)] transition-colors hover:bg-[var(--color-border)] disabled:opacity-30"
                aria-label="Move up"
              >
                <svg className="h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
              </button>
              <button
                type="button"
                onClick={() => moveBlock(i, 1)}
                disabled={i === blocks.length - 1}
                className="flex h-[28px] w-[28px] items-center justify-center rounded text-[var(--color-gray-medium)] transition-colors hover:bg-[var(--color-border)] disabled:opacity-30"
                aria-label="Move down"
              >
                <svg className="h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </button>
              <button
                type="button"
                onClick={() => removeBlock(i)}
                disabled={blocks.length <= 1}
                className="flex h-[28px] w-[28px] items-center justify-center rounded text-red-500 transition-colors hover:bg-red-50 disabled:opacity-30"
                aria-label="Remove block"
              >
                <svg className="h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>

          {block.type === 'text' ? (
            <textarea
              value={block.content}
              onChange={(e) => updateBlock(i, 'content', e.target.value)}
              placeholder="Write a paragraph..."
              rows={3}
              className="w-full rounded-[8px] border border-[var(--color-input-border)] bg-white px-3 py-2.5 text-[15px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] placeholder:text-[var(--color-placeholder)]"
            />
          ) : (
            <div className="space-y-3">
              <input
                type="url"
                value={block.url}
                onChange={(e) => updateBlock(i, 'url', e.target.value)}
                placeholder="Image URL (e.g. https://picsum.photos/seed/.../640/360)"
                className="w-full rounded-[8px] border border-[var(--color-input-border)] bg-white px-3 py-2.5 text-[15px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] placeholder:text-[var(--color-placeholder)]"
              />
              <input
                type="text"
                value={block.caption}
                onChange={(e) => updateBlock(i, 'caption', e.target.value)}
                placeholder="Caption (optional)"
                className="w-full rounded-[8px] border border-[var(--color-input-border)] bg-white px-3 py-2.5 text-[15px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] placeholder:text-[var(--color-placeholder)]"
              />
              {block.url && (
                <img src={block.url} alt={block.caption || 'Preview'} className="h-40 w-full rounded-[8px] object-cover" />
              )}
            </div>
          )}

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => addBlock('text', i)}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-white px-2.5 py-1 text-[12px] font-medium leading-[16px] text-[var(--color-gray-dark)] transition-colors hover:bg-[var(--color-surface)]"
            >
              <svg className="h-[12px] w-[12px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              Text
            </button>
            <button
              type="button"
              onClick={() => addBlock('image', i)}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-white px-2.5 py-1 text-[12px] font-medium leading-[16px] text-[var(--color-gray-dark)] transition-colors hover:bg-[var(--color-surface)]"
            >
              <svg className="h-[12px] w-[12px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              Image
            </button>
          </div>
        </div>
      ))}

      {blocks.length === 0 && (
        <div className="rounded-[8px] border border-dashed border-[var(--color-border-hover)] py-8 text-center">
          <p className="text-[15px] text-[var(--color-gray-medium)]">No content yet. Add a text or image block to get started.</p>
        </div>
      )}

      {blocks.length > 0 && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => addBlock('text', blocks.length - 1)}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border)] bg-white px-3 py-2 text-[13px] font-medium leading-[18px] text-[var(--color-gray-dark)] transition-colors hover:bg-[var(--color-surface)]"
          >
            <svg className="h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            Add Text
          </button>
          <button
            type="button"
            onClick={() => addBlock('image', blocks.length - 1)}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-border)] bg-white px-3 py-2 text-[13px] font-medium leading-[18px] text-[var(--color-gray-dark)] transition-colors hover:bg-[var(--color-surface)]"
          >
            <svg className="h-[14px] w-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            Add Image
          </button>
        </div>
      )}
    </div>
  );
}
