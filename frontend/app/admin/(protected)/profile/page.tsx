'use client';

import { AccountSettings } from '@/components/admin/AccountSettings';
import { SingletonEditor } from '@/components/admin/SingletonEditor';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  {
    key: 'avatarUrl',
    label: 'Profile photo',
    type: 'avatar',
    span: 2,
    fallbackKey: 'name',
    help: 'Shown in the about section. PNG, JPEG, WebP or GIF up to 4 MB.',
  },
  {
    key: 'heroTech',
    label: 'Hero technology icons',
    type: 'techList',
    span: 2,
    required: true,
    help: 'These icons orbit the hero visual. Drag the order with the arrows, or use Devicon classes from the suggestions.',
  },
  { key: 'name', label: 'Full name', required: true },
  { key: 'handle', label: 'Handle', required: true },
  { key: 'role', label: 'Role', required: true },
  { key: 'tagline', label: 'Availability tagline' },
  { key: 'email', label: 'Email', required: true },
  { key: 'phone', label: 'Phone' },
  { key: 'location', label: 'Location' },
  { key: 'yearsExperience', label: 'Years of experience', type: 'number' },
  { key: 'available', label: 'Available for work', type: 'checkbox' },
  { key: 'resumeUrl', label: 'Résumé URL' },
  { key: 'bio', label: 'Hero bio', type: 'textarea', span: 2 },
  {
    key: 'roles',
    label: 'Typewriter roles',
    type: 'stringList',
    span: 2,
    help: 'One role per line. These animate in the hero.',
  },
  {
    key: 'social',
    label: 'Social links',
    type: 'json',
    span: 2,
    help: 'Array of { "label": string, "icon": "fab fa-github", "url": string }',
  },
  {
    key: 'stats',
    label: 'About stats',
    type: 'json',
    span: 2,
    help: 'Array of { "label": string, "value": number, "suffix"?: string }',
  },
  {
    key: 'highlights',
    label: 'About highlights',
    type: 'json',
    span: 2,
    help: 'Array of { "label": string, "value": string, "icon": "fas fa-user" }',
  },
];

export default function AdminProfilePage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <SingletonEditor
        title="Profile"
        description="Controls the hero tech orbit, bio, about section, contact details and footer."
        resource="profile"
        fields={FIELDS}
      />
      <AccountSettings />
    </div>
  );
}
