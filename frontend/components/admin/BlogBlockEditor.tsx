'use client';

import { useRef, useState } from 'react';
import { assetUrl } from '@/lib/assets';
import type { ContentBlock } from '@/lib/types';
import { cn } from '@/lib/utils';
import { errorMessage } from './admin-form';

const inputBase =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60';

const BLOCK_TYPES: { type: ContentBlock['type']; label: string; icon: string }[] = [
  { type: 'paragraph', label: 'Paragraph', icon: 'fas fa-paragraph' },
  { type: 'heading', label: 'Heading', icon: 'fas fa-heading' },
  { type: 'list', label: 'List', icon: 'fas fa-list-ul' },
  { type: 'code', label: 'Code', icon: 'fas fa-code' },
  { type: 'quote', label: 'Quote', icon: 'fas fa-quote-left' },
  { type: 'image', label: 'Image', icon: 'fas fa-image' },
];

const BLOCK_LABELS: Record<ContentBlock['type'], string> = {
  paragraph: 'Paragraph',
  heading: 'Heading',
  list: 'List',
  code: 'Code block',
  quote: 'Quote',
  image: 'Inline image',
};

function createBlock(type: ContentBlock['type']): ContentBlock {
  switch (type) {
    case 'heading':
      return { type: 'heading', level: 2, text: '' };
    case 'list':
      return { type: 'list', items: [''] };
    case 'code':
      return { type: 'code', language: 'ts', code: '' };
    case 'quote':
      return { type: 'quote', text: '' };
    case 'image':
      return { type: 'image', src: '', alt: '', caption: '' };
    default:
      return { type: 'paragraph', text: '' };
  }
}

interface BlogBlockEditorProps {
  label: string;
  value: unknown;
  error?: string;
  help?: string;
  required?: boolean;
  disabled?: boolean;
  onUpload?: (file: File) => Promise<string>;
  onChange: (value: unknown) => void;
}

export function BlogBlockEditor({
  label,
  value,
  error,
  help,
  required,
  disabled,
  onUpload,
  onChange,
}: BlogBlockEditorProps) {
  const blocks = Array.isArray(value) ? (value as ContentBlock[]) : [];

  function replace(index: number, next: ContentBlock) {
    onChange(blocks.map((block, current) => (current === index ? next : block)));
  }

  function remove(index: number) {
    onChange(blocks.filter((_, current) => current !== index));
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    const currentBlock = next[index];
    const targetBlock = next[target];
    if (!currentBlock || !targetBlock) return;
    next[index] = targetBlock;
    next[target] = currentBlock;
    onChange(next);
  }

  function add(type: ContentBlock['type']) {
    onChange([...blocks, createBlock(type)]);
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {label}
            {required ? <span className="ml-1 text-brand-400">*</span> : null}
          </span>
          {help ? <p className="mt-1 text-xs text-gray-500">{help}</p> : null}
        </div>
        <span className="text-xs text-gray-500">
          {blocks.length} {blocks.length === 1 ? 'block' : 'blocks'}
        </span>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-3 sm:p-4">
        <div className="mb-4 flex flex-wrap gap-2">
          {BLOCK_TYPES.map((option) => (
            <button
              key={option.type}
              type="button"
              disabled={disabled}
              onClick={() => add(option.type)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:border-brand-500/40 hover:bg-brand-500/10 hover:text-white disabled:opacity-50"
            >
              <i className={option.icon} /> {option.label}
            </button>
          ))}
        </div>

        {blocks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 px-4 py-10 text-center text-sm text-gray-500">
            <i className="fas fa-pen-nib mb-3 block text-2xl text-brand-400/70" />
            Start writing by adding a paragraph, heading, list, code block, quote, or image.
          </div>
        ) : (
          <div className="space-y-3">
            {blocks.map((block, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-400">
                    <i className={BLOCK_TYPES.find((item) => item.type === block.type)?.icon} />
                    {BLOCK_LABELS[block.type] ?? 'Block'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={disabled || index === 0}
                      onClick={() => move(index, -1)}
                      className="rounded-md p-1.5 text-xs text-gray-400 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
                      aria-label="Move block up"
                    >
                      <i className="fas fa-arrow-up" />
                    </button>
                    <button
                      type="button"
                      disabled={disabled || index === blocks.length - 1}
                      onClick={() => move(index, 1)}
                      className="rounded-md p-1.5 text-xs text-gray-400 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
                      aria-label="Move block down"
                    >
                      <i className="fas fa-arrow-down" />
                    </button>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => remove(index)}
                      className="rounded-md p-1.5 text-xs text-red-400 transition hover:bg-red-500/10 disabled:opacity-30"
                      aria-label="Delete block"
                    >
                      <i className="fas fa-trash" />
                    </button>
                  </div>
                </div>

                <div className="p-3 sm:p-4">
                  {block.type === 'paragraph' ? (
                    <textarea
                      className={cn(inputBase, 'min-h-[96px] resize-y')}
                      value={block.text}
                      disabled={disabled}
                      placeholder="Write a paragraph..."
                      onChange={(event) => replace(index, { ...block, text: event.target.value })}
                    />
                  ) : null}

                  {block.type === 'heading' ? (
                    <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                      <select
                        className={inputBase}
                        value={block.level}
                        disabled={disabled}
                        onChange={(event) =>
                          replace(index, {
                            ...block,
                            level: Number(event.target.value) === 3 ? 3 : 2,
                          })
                        }
                      >
                        <option value={2}>Heading 2</option>
                        <option value={3}>Heading 3</option>
                      </select>
                      <input
                        type="text"
                        className={inputBase}
                        value={block.text}
                        disabled={disabled}
                        placeholder="Section heading"
                        onChange={(event) =>
                          replace(index, { ...block, text: event.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {block.type === 'list' ? (
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs text-gray-400">
                        <input
                          type="checkbox"
                          checked={Boolean(block.ordered)}
                          disabled={disabled}
                          onChange={(event) =>
                            replace(index, { ...block, ordered: event.target.checked })
                          }
                          className="h-4 w-4 accent-brand-500"
                        />
                        Numbered list
                      </label>
                      <textarea
                        className={cn(inputBase, 'min-h-[96px] resize-y')}
                        value={block.items.join('\n')}
                        disabled={disabled}
                        placeholder="One list item per line"
                        onChange={(event) =>
                          replace(index, { ...block, items: event.target.value.split('\n') })
                        }
                      />
                    </div>
                  ) : null}

                  {block.type === 'code' ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        className={inputBase}
                        value={block.language}
                        disabled={disabled}
                        placeholder="Language, e.g. ts, python, bash"
                        onChange={(event) =>
                          replace(index, { ...block, language: event.target.value })
                        }
                      />
                      <textarea
                        className={cn(
                          inputBase,
                          'min-h-[140px] resize-y font-mono text-xs leading-relaxed',
                        )}
                        value={block.code}
                        disabled={disabled}
                        spellCheck={false}
                        placeholder="Paste code here..."
                        onChange={(event) =>
                          replace(index, { ...block, code: event.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {block.type === 'quote' ? (
                    <div className="space-y-2">
                      <textarea
                        className={cn(inputBase, 'min-h-[80px] resize-y')}
                        value={block.text}
                        disabled={disabled}
                        placeholder="Quote text"
                        onChange={(event) =>
                          replace(index, { ...block, text: event.target.value })
                        }
                      />
                      <input
                        type="text"
                        className={inputBase}
                        value={block.cite ?? ''}
                        disabled={disabled}
                        placeholder="Attribution (optional)"
                        onChange={(event) =>
                          replace(index, { ...block, cite: event.target.value })
                        }
                      />
                    </div>
                  ) : null}

                  {block.type === 'image' ? (
                    <ImageBlockEditor
                      block={block}
                      disabled={disabled}
                      onUpload={onUpload}
                      onChange={(next) => replace(index, next)}
                    />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

function ImageBlockEditor({
  block,
  disabled,
  onUpload,
  onChange,
}: {
  block: Extract<ContentBlock, { type: 'image' }>;
  disabled?: boolean;
  onUpload?: (file: File) => Promise<string>;
  onChange: (block: ContentBlock) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFile(file: File | undefined) {
    if (!file || !onUpload) return;
    if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
      setUploadError('Use a PNG, JPEG, WebP or GIF image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be 5 MB or smaller.');
      return;
    }

    setUploading(true);
    setUploadError('');
    try {
      const url = await onUpload(file);
      onChange({ ...block, src: url });
    } catch (error) {
      setUploadError(errorMessage(error));
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-slate-900/60">
          {block.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={assetUrl(block.src)} alt={block.alt ?? ''} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-gray-500">
              <i className="fas fa-image text-2xl" />
              No image selected
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={disabled || uploading || !onUpload}
              onClick={() => fileInput.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium transition hover:bg-white/10 disabled:opacity-50"
            >
              {uploading ? (
                <i className="fas fa-spinner fa-spin" />
              ) : (
                <i className="fas fa-upload" />
              )}
              {block.src ? 'Replace' : 'Upload image'}
            </button>
            {block.src ? (
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={() => onChange({ ...block, src: '' })}
                className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
              >
                <i className="fas fa-trash" /> Remove
              </button>
            ) : null}
          </div>
          <input
            type="text"
            className={inputBase}
            value={block.src}
            disabled={disabled}
            placeholder="Image URL or /uploads/..."
            onChange={(event) => onChange({ ...block, src: event.target.value })}
          />
          <p className="text-[11px] text-gray-500">
            PNG, JPEG, WebP or GIF · up to 5 MB.
          </p>
          {uploadError ? <p className="text-xs text-red-400">{uploadError}</p> : null}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          className={inputBase}
          value={block.alt ?? ''}
          disabled={disabled}
          placeholder="Alt text for accessibility"
          onChange={(event) => onChange({ ...block, alt: event.target.value })}
        />
        <input
          type="text"
          className={inputBase}
          value={block.caption ?? ''}
          disabled={disabled}
          placeholder="Caption (optional)"
          onChange={(event) => onChange({ ...block, caption: event.target.value })}
        />
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="sr-only"
        onChange={(event) => {
          void handleFile(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
    </div>
  );
}
