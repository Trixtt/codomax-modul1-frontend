import { useEffect, useRef, useState } from 'react';
import { sanitizeRichText, stripRichText } from '../utils/richText';

const FONT_OPTIONS = [
  { label: 'Default', value: '' },
  { label: 'Sans-serif', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Serif', value: 'Georgia, serif' },
  { label: 'Monospace', value: 'Courier New, monospace' },
];

const SIZE_OPTIONS = [
  { label: 'Small', size: 2 },
  { label: 'Normal', size: 3 },
  { label: 'Large', size: 5 },
  { label: 'Huge', size: 7 },
];

const BLOCK_OPTIONS = [
  { label: 'Body Text', tag: '<p>' },
  { label: 'Heading H2', tag: '<h2>' },
  { label: 'Heading H3', tag: '<h3>' },
];

function ToolbarButton({ active = false, title, onMouseDown, children }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      onMouseDown={onMouseDown}
      className={`flex h-[32px] min-w-[32px] items-center justify-center rounded-[6px] border text-[13px] leading-none transition-colors duration-150 ${
        active
          ? 'border-[var(--color-apple-blue)] bg-[rgba(0,113,227,0.1)] text-[var(--color-apple-blue)]'
          : 'border-transparent text-[var(--color-gray-dark)] hover:bg-[var(--color-border)]'
      }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-0.5 h-[20px] w-px bg-[var(--color-border)]" />;
}

export default function TextBlockEditor({ value, onChange }) {
  const editorRef = useRef(null);
  const savedRangeRef = useRef(null);
  const [activeStates, setActiveStates] = useState({});
  const [isEmpty, setIsEmpty] = useState(!stripRichText(value));

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = sanitizeRichText(value) || '';
      setIsEmpty(!stripRichText(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current && editorRef.current.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    if (!editorRef.current) return;
    const sel = window.getSelection();
    if (savedRangeRef.current && editorRef.current.contains(savedRangeRef.current.startContainer)) {
      if (sel) sel.removeAllRanges();
      sel?.addRange(savedRangeRef.current);
    }
    editorRef.current.focus();
  };

  const syncFromDom = () => {
    if (!editorRef.current) return;
    onChange(editorRef.current.innerHTML);
    setIsEmpty(!stripRichText(editorRef.current.innerHTML));
  };

  const updateActiveStates = () => {
    try {
      setActiveStates({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough'),
        justifyLeft: document.queryCommandState('justifyLeft'),
        justifyCenter: document.queryCommandState('justifyCenter'),
        justifyRight: document.queryCommandState('justifyRight'),
        justifyFull: document.queryCommandState('justifyFull'),
        ul: document.queryCommandState('insertUnorderedList'),
        ol: document.queryCommandState('insertOrderedList'),
        block: (document.queryCommandValue('formatBlock') || '').toLowerCase().replace('<', '').replace('>', ''),
      });
    } catch {
      setActiveStates({});
    }
  };

  const exec = (command, commandValue) => {
    if (!editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !editorRef.current.contains(sel.anchorNode)) {
      restoreSelection();
    }
    document.execCommand(command, false, commandValue);
    syncFromDom();
    updateActiveStates();
  };

  const handleKeyDown = (e) => {
    if (!(e.metaKey || e.ctrlKey)) return;
    const shortcuts = { b: 'bold', i: 'italic', u: 'underline' };
    const cmd = shortcuts[e.key.toLowerCase()];
    if (cmd) {
      e.preventDefault();
      exec(cmd);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const clipboardHtml = e.clipboardData.getData('text/html');
    const clipboardText = e.clipboardData.getData('text/plain');
    const cleanHtml = clipboardHtml ? sanitizeRichText(clipboardHtml) : '';
    if (cleanHtml && stripRichText(cleanHtml)) {
      document.execCommand('insertHTML', false, cleanHtml);
    } else if (clipboardText) {
      document.execCommand('insertText', false, clipboardText);
    }
    syncFromDom();
  };

  const handleBlur = () => {
    if (!editorRef.current) return;
    const clean = sanitizeRichText(editorRef.current.innerHTML);
    if (clean !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = clean;
    }
    onChange(clean);
    setIsEmpty(!stripRichText(clean));
  };

  return (
    <div>
      <div
        className="mb-2 flex flex-wrap items-center gap-x-1 gap-y-1.5 rounded-[8px] border border-[var(--color-border)] bg-white p-1.5"
        role="toolbar"
        aria-label="Formatting options"
      >
        <select
          value={
            activeStates.block === 'h2'
              ? '<h2>'
              : activeStates.block === 'h3'
                ? '<h3>'
                : '<p>'
          }
          onChange={(e) => exec('formatBlock', e.target.value)}
          onMouseDown={(e) => e.stopPropagation()}
          className="h-[32px] cursor-pointer rounded-[6px] border border-[var(--color-input-border)] bg-white px-1.5 text-[12px] font-medium text-[var(--color-gray-dark)] outline-none transition-colors focus:border-[var(--color-apple-blue)]"
          title="Paragraph style"
        >
          {BLOCK_OPTIONS.map((opt) => (
            <option key={opt.tag} value={opt.tag}>{opt.label}</option>
          ))}
        </select>

        <Divider />

        <select
          value=""
          onChange={(e) => {
            if (e.target.value) exec('fontName', e.target.value);
          }}
          className="h-[32px] w-[92px] cursor-pointer rounded-[6px] border border-[var(--color-input-border)] bg-white px-1.5 text-[12px] font-medium text-[var(--color-gray-dark)] outline-none transition-colors focus:border-[var(--color-apple-blue)]"
          title="Font family"
        >
          <option value="">Font</option>
          {FONT_OPTIONS.filter((f) => f.value).map((f) => (
            <option key={f.label} value={f.value}>{f.label}</option>
          ))}
        </select>

        <select
          value=""
          onChange={(e) => {
            if (e.target.value) exec('fontSize', e.target.value);
          }}
          className="h-[32px] w-[84px] cursor-pointer rounded-[6px] border border-[var(--color-input-border)] bg-white px-1.5 text-[12px] font-medium text-[var(--color-gray-dark)] outline-none transition-colors focus:border-[var(--color-apple-blue)]"
          title="Font size"
        >
          <option value="">Size</option>
          {SIZE_OPTIONS.map((s) => (
            <option key={s.size} value={String(s.size)}>{s.label}</option>
          ))}
        </select>

        <Divider />

        <ToolbarButton title="Bold (Ctrl+B)" active={activeStates.bold} onMouseDown={(e) => { e.preventDefault(); exec('bold'); }}>
          <span className="font-bold">B</span>
        </ToolbarButton>
        <ToolbarButton title="Italic (Ctrl+I)" active={activeStates.italic} onMouseDown={(e) => { e.preventDefault(); exec('italic'); }}>
          <span className="font-serif italic">I</span>
        </ToolbarButton>
        <ToolbarButton title="Underline (Ctrl+U)" active={activeStates.underline} onMouseDown={(e) => { e.preventDefault(); exec('underline'); }}>
          <span className="underline">U</span>
        </ToolbarButton>
        <ToolbarButton title="Strikethrough" active={activeStates.strikeThrough} onMouseDown={(e) => { e.preventDefault(); exec('strikeThrough'); }}>
          <span className="line-through">S</span>
        </ToolbarButton>

        <Divider />

        <ToolbarButton title="Align left" active={activeStates.justifyLeft} onMouseDown={(e) => { e.preventDefault(); exec('justifyLeft'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 6h16M4 10h10M4 14h16M4 18h10" /></svg>
        </ToolbarButton>
        <ToolbarButton title="Align center" active={activeStates.justifyCenter} onMouseDown={(e) => { e.preventDefault(); exec('justifyCenter'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 6h16M7 10h10M4 14h16M7 18h10" /></svg>
        </ToolbarButton>
        <ToolbarButton title="Align right" active={activeStates.justifyRight} onMouseDown={(e) => { e.preventDefault(); exec('justifyRight'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 6h16M10 10h10M4 14h16M10 18h10" /></svg>
        </ToolbarButton>
        <ToolbarButton title="Justify" active={activeStates.justifyFull} onMouseDown={(e) => { e.preventDefault(); exec('justifyFull'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
        </ToolbarButton>

        <Divider />

        <ToolbarButton title="Bullet list" active={activeStates.ul} onMouseDown={(e) => { e.preventDefault(); exec('insertUnorderedList'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" /></svg>
        </ToolbarButton>
        <ToolbarButton title="Numbered list" active={activeStates.ol} onMouseDown={(e) => { e.preventDefault(); exec('insertOrderedList'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-.5" /></svg>
        </ToolbarButton>
        <ToolbarButton title="Clear formatting" onMouseDown={(e) => { e.preventDefault(); exec('removeFormat'); exec('formatBlock', '<p>'); }}>
          <svg className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V4h16v3M9 20h6M12 4l-3 16" /></svg>
        </ToolbarButton>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Text block content"
        onInput={syncFromDom}
        onBlur={handleBlur}
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        onMouseUp={() => { updateActiveStates(); saveSelection(); }}
        onKeyUp={() => { updateActiveStates(); saveSelection(); }}
        onFocus={updateActiveStates}
        className={`rich-text-editor rich-text-content min-h-[96px] w-full rounded-[8px] border border-[var(--color-input-border)] bg-white px-3 py-2.5 text-[15px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] ${isEmpty ? 'is-empty' : ''}`}
      />
    </div>
  );
}
