'use client';

import { SingletonEditor } from '@/components/admin/SingletonEditor';
import { ResourceManager } from '@/components/admin/ResourceManager';
import type { FieldConfig } from '@/components/admin/admin-form';

const GITHUB_FIELDS: FieldConfig[] = [
  { key: 'handle', label: 'GitHub handle', required: true },
  { key: 'role', label: 'Role' },
  { key: 'repos', label: 'Repos count' },
  { key: 'stars', label: 'Stars' },
  { key: 'followers', label: 'Followers' },
  { key: 'contributions', label: 'Contributions' },
  { key: 'profileUrl', label: 'Profile URL', span: 2 },
  { key: 'contributionsLastYear', label: 'Contributions caption', span: 2 },
  {
    key: 'graph',
    label: 'Contribution graph',
    type: 'json',
    span: 2,
    help: 'Flat array of daily levels (0–4), 7 entries per week column; 364 entries ≈ 52 weeks.',
  },
];

const REPO_FIELDS: FieldConfig[] = [
  { key: 'name', label: 'Repository name', required: true },
  {
    key: 'description',
    label: 'Description',
    type: 'textarea',
    span: 2,
  },
  { key: 'language', label: 'Language' },
  {
    key: 'languageColor',
    label: 'Language color',
    help: 'Tailwind text class, e.g. text-yellow-400',
  },
  { key: 'stars', label: 'Stars' },
  { key: 'forks', label: 'Forks' },
  { key: 'url', label: 'Repository URL', span: 2 },
  {
    key: 'visibility',
    label: 'Visibility',
    type: 'select',
    options: [
      { label: 'Public', value: 'Public' },
      { label: 'Private', value: 'Private' },
    ],
  },
];

const REPO_EMPTY = {
  name: '',
  description: '',
  language: 'TypeScript',
  languageColor: 'text-cyan-400',
  stars: '0',
  forks: '0',
  url: '#',
  visibility: 'Public',
};

export default function AdminGithubPage() {
  return (
    <div className="space-y-12">
      <SingletonEditor
        title="GitHub"
        description="Open-source stats and the contribution heatmap."
        resource="github"
        fields={GITHUB_FIELDS}
      />

      <ResourceManager
        title="Pinned repositories"
        description="Repositories shown in the Open Source section."
        resource="repos"
        idKey="name"
        itemLabel="repository"
        searchKeys={['name', 'language', 'description']}
        fields={REPO_FIELDS}
        emptyItem={REPO_EMPTY}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'language', label: 'Language' },
          { key: 'stars', label: 'Stars' },
          { key: 'visibility', label: 'Visibility' },
        ]}
      />
    </div>
  );
}
