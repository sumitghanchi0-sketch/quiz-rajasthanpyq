import React, { useRef, useState } from 'react';
import { Bold, Underline, Italic, Eye, EyeOff } from 'lucide-react';
import { RichText } from './RichText';

interface RichTextInputProps {
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
  rows?: number;
}

export const RichTextInput: React.FC<RichTextInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const wrapSelection = (tag: 'b' | 'u' | 'i') => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const selected = value.slice(start, end);
    const wrapped = `<${tag}>${selected || 'text'}</${tag}>`;
    const next = value.slice(0, start) + wrapped + value.slice(end);
    onChange(next);

    window.requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + wrapped.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-slate-700">{label}</label>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => wrapSelection('b')}
            title="Bold (<b>)"
            className="rounded border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => wrapSelection('u')}
            title="Underline (<u>)"
            className="rounded border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100"
          >
            <Underline className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => wrapSelection('i')}
            title="Italic (<i>)"
            className="rounded border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="ml-1 inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
          >
            {showPreview ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            {showPreview ? 'Hide' : 'Preview'}
          </button>
        </div>
      </div>

      <textarea
        ref={textareaRef}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />

      {showPreview && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800">
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Safe Preview
          </div>
          {value ? <RichText text={value} /> : <span className="text-slate-400">Empty</span>}
        </div>
      )}
    </div>
  );
};
