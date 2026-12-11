import { heroTech } from '../data/hero-tech.js';
import { db } from './connection.js';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  admin_id TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  handle TEXT NOT NULL,
  role TEXT NOT NULL,
  tagline TEXT NOT NULL,
  bio TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  years_experience INTEGER NOT NULL,
  available INTEGER NOT NULL,
  resume_url TEXT NOT NULL,
  avatar_url TEXT NOT NULL DEFAULT '',
  hero_tech TEXT NOT NULL DEFAULT '[]',
  social TEXT NOT NULL,
  roles TEXT NOT NULL,
  stats TEXT NOT NULL,
  highlights TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS github (
  id INTEGER PRIMARY KEY,
  handle TEXT NOT NULL,
  role TEXT NOT NULL,
  repos TEXT NOT NULL,
  stars TEXT NOT NULL,
  followers TEXT NOT NULL,
  contributions TEXT NOT NULL,
  profile_url TEXT NOT NULL,
  contributions_last_year TEXT NOT NULL,
  graph TEXT NOT NULL,
  section_eyebrow TEXT NOT NULL DEFAULT '07. GITHUB',
  section_title TEXT NOT NULL DEFAULT 'My',
  section_highlight TEXT NOT NULL DEFAULT 'Open Source',
  section_subtitle TEXT NOT NULL DEFAULT 'Contributions and repositories on GitHub',
  activity_title TEXT NOT NULL DEFAULT 'Contribution Activity',
  profile_label TEXT NOT NULL DEFAULT 'View Profile',
  repos_label TEXT NOT NULL DEFAULT 'Repos',
  stars_label TEXT NOT NULL DEFAULT 'Stars',
  followers_label TEXT NOT NULL DEFAULT 'Followers'
);

CREATE TABLE IF NOT EXISTS skills (
  name TEXT PRIMARY KEY,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  level INTEGER NOT NULL,
  category TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skill_groups (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  icon TEXT NOT NULL,
  accent TEXT NOT NULL,
  items TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT NOT NULL,
  gradient TEXT NOT NULL,
  icon TEXT NOT NULL,
  featured INTEGER NOT NULL,
  github TEXT NOT NULL,
  demo TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experience (
  id TEXT PRIMARY KEY,
  period TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  company_accent TEXT NOT NULL,
  icon TEXT NOT NULL,
  gradient TEXT NOT NULL,
  type TEXT NOT NULL,
  mode TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
  id TEXT PRIMARY KEY,
  period TEXT NOT NULL,
  title TEXT NOT NULL,
  institution TEXT NOT NULL,
  icon TEXT NOT NULL,
  accent TEXT NOT NULL,
  gradient TEXT NOT NULL,
  description TEXT NOT NULL,
  footer_label TEXT NOT NULL,
  footer_value TEXT NOT NULL,
  footer_icon TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  category TEXT NOT NULL,
  category_icon TEXT NOT NULL,
  category_accent TEXT NOT NULL,
  date TEXT NOT NULL,
  read_time TEXT NOT NULL,
  gradient TEXT NOT NULL,
  icon TEXT NOT NULL,
  author TEXT NOT NULL,
  url TEXT NOT NULL,
  tags TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  content_html TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS repos (
  name TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  language TEXT NOT NULL,
  language_color TEXT NOT NULL,
  stars TEXT NOT NULL,
  forks TEXT NOT NULL,
  url TEXT NOT NULL,
  visibility TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL,
  is_read INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_messages_created ON contact_messages (created_at DESC);
`;

export function createSchema(): void {
  db.exec(SCHEMA);

  const profileColumns = db.prepare('PRAGMA table_info(profile)').all() as {
    name: string;
  }[];
  if (!profileColumns.some((column) => column.name === 'avatar_url')) {
    db.exec("ALTER TABLE profile ADD COLUMN avatar_url TEXT NOT NULL DEFAULT ''");
  }
  if (!profileColumns.some((column) => column.name === 'hero_tech')) {
    db.exec("ALTER TABLE profile ADD COLUMN hero_tech TEXT NOT NULL DEFAULT '[]'");
    const hasProfile = db.prepare('SELECT id FROM profile WHERE id = 1').get();
    if (hasProfile) {
      db.prepare('UPDATE profile SET hero_tech = ? WHERE id = 1').run(
        JSON.stringify(heroTech),
      );
    }
  }

  const blogColumns = db.prepare('PRAGMA table_info(blog_posts)').all() as {
    name: string;
  }[];
  if (!blogColumns.some((column) => column.name === 'image_url')) {
    db.exec("ALTER TABLE blog_posts ADD COLUMN image_url TEXT NOT NULL DEFAULT ''");
  }
  if (!blogColumns.some((column) => column.name === 'content_html')) {
    db.exec("ALTER TABLE blog_posts ADD COLUMN content_html TEXT NOT NULL DEFAULT ''");
  }

  const githubColumns = db.prepare('PRAGMA table_info(github)').all() as {
    name: string;
  }[];
  const githubSectionDefaults: Record<string, string> = {
    section_eyebrow: "'07. GITHUB'",
    section_title: "'My'",
    section_highlight: "'Open Source'",
    section_subtitle: "'Contributions and repositories on GitHub'",
    activity_title: "'Contribution Activity'",
    profile_label: "'View Profile'",
    repos_label: "'Repos'",
    stars_label: "'Stars'",
    followers_label: "'Followers'",
  };
  for (const [column, fallback] of Object.entries(githubSectionDefaults)) {
    if (!githubColumns.some((existing) => existing.name === column)) {
      db.exec(
        `ALTER TABLE github ADD COLUMN ${column} TEXT NOT NULL DEFAULT ${fallback}`,
      );
    }
  }
}
