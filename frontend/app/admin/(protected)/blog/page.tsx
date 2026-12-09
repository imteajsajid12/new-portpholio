'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import type { FieldConfig } from '@/components/admin/admin-form';

const CONTENT_HELP =
  'JSON array of blocks. Supported: { "type": "paragraph", "text" }, { "type": "heading", "level": 2|3, "text" }, { "type": "list", "items": ["..."], "ordered"?: true }, { "type": "code", "language": "ts", "code": "..." }, { "type": "quote", "text", "cite"?: "..." }';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'Slug / ID', required: true, help: 'Used in /blog/<id>.' },
  { key: 'title', label: 'Title', required: true },
  { key: 'category', label: 'Category' },
  { key: 'date', label: 'Date', help: 'Free text, e.g. Dec 5, 2026' },
  { key: 'readTime', label: 'Read time', help: 'e.g. 8 min read' },
  { key: 'author', label: 'Author' },
  { key: 'categoryIcon', label: 'Category icon class' },
  { key: 'categoryAccent', label: 'Category accent class' },
  { key: 'icon', label: 'Cover icon class' },
  { key: 'gradient', label: 'Gradient classes' },
  { key: 'url', label: 'URL', help: 'Should match /blog/<id>.' },
  { key: 'excerpt', label: 'Excerpt', type: 'textarea', span: 2 },
  { key: 'tags', label: 'Tags', type: 'tags', span: 2, help: 'Comma separated.' },
  { key: 'content', label: 'Content blocks', type: 'json', span: 2, help: CONTENT_HELP },
];

const EMPTY = {
  id: '',
  title: '',
  excerpt: '',
  category: 'Engineering',
  categoryIcon: 'fas fa-folder',
  categoryAccent: 'text-brand-400',
  date: '',
  readTime: '5 min read',
  gradient: 'from-brand-600 to-cyan-500',
  icon: 'fas fa-brain',
  author: 'Alex Morgan',
  url: '/blog/',
  tags: [] as string[],
  content: [] as unknown[],
};

export default function AdminBlogPage() {
  return (
    <ResourceManager
      title="Blog"
      description="Articles shown on the home page and rendered at /blog/<id>."
      resource="blog"
      idKey="id"
      itemLabel="article"
      searchKeys={['title', 'category', 'excerpt']}
      fields={FIELDS}
      emptyItem={EMPTY}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'date', label: 'Date' },
        {
          key: 'content',
          label: 'Blocks',
          render: (item) =>
            Array.isArray(item.content) ? `${item.content.length} blocks` : '—',
        },
      ]}
    />
  );
}
