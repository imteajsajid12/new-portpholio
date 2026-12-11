import type {
  BlogPost,
  Education,
  Experience,
  GithubStats,
  PortfolioData,
  Profile,
  Project,
  Repo,
  Skill,
  SkillGroup,
} from '../types.js';
import { db } from './connection.js';

type ColumnKind = 'text' | 'json' | 'bool' | 'int';

interface ColumnDef {
  key: string;
  column: string;
  kind?: ColumnKind;
}

interface CollectionDef {
  table: string;
  idKey: string;
  idColumn: string;
  columns: ColumnDef[];
  orderBy: string;
}

export type CollectionName =
  | 'projects'
  | 'skills'
  | 'skill-groups'
  | 'experience'
  | 'education'
  | 'blog'
  | 'repos';

const DEFAULT_ORDER = 'sort_order ASC, rowid ASC';

export const collectionDefs: Record<CollectionName, CollectionDef> = {
  projects: {
    table: 'projects',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'description', column: 'description' },
      { key: 'category', column: 'category' },
      { key: 'tags', column: 'tags', kind: 'json' },
      { key: 'gradient', column: 'gradient' },
      { key: 'icon', column: 'icon' },
      { key: 'featured', column: 'featured', kind: 'bool' },
      { key: 'github', column: 'github' },
      { key: 'demo', column: 'demo' },
    ],
  },
  skills: {
    table: 'skills',
    idKey: 'name',
    idColumn: 'name',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'name', column: 'name' },
      { key: 'icon', column: 'icon' },
      { key: 'color', column: 'color' },
      { key: 'level', column: 'level', kind: 'int' },
      { key: 'category', column: 'category' },
    ],
  },
  'skill-groups': {
    table: 'skill_groups',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'icon', column: 'icon' },
      { key: 'accent', column: 'accent' },
      { key: 'items', column: 'items', kind: 'json' },
    ],
  },
  experience: {
    table: 'experience',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'period', column: 'period' },
      { key: 'role', column: 'role' },
      { key: 'company', column: 'company' },
      { key: 'companyAccent', column: 'company_accent' },
      { key: 'icon', column: 'icon' },
      { key: 'gradient', column: 'gradient' },
      { key: 'type', column: 'type' },
      { key: 'mode', column: 'mode' },
      { key: 'description', column: 'description' },
      { key: 'tags', column: 'tags', kind: 'json' },
    ],
  },
  education: {
    table: 'education',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'period', column: 'period' },
      { key: 'title', column: 'title' },
      { key: 'institution', column: 'institution' },
      { key: 'icon', column: 'icon' },
      { key: 'accent', column: 'accent' },
      { key: 'gradient', column: 'gradient' },
      { key: 'description', column: 'description' },
      { key: 'footerLabel', column: 'footer_label' },
      { key: 'footerValue', column: 'footer_value' },
      { key: 'footerIcon', column: 'footer_icon' },
    ],
  },
  blog: {
    table: 'blog_posts',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'excerpt', column: 'excerpt' },
      { key: 'category', column: 'category' },
      { key: 'categoryIcon', column: 'category_icon' },
      { key: 'categoryAccent', column: 'category_accent' },
      { key: 'date', column: 'date' },
      { key: 'readTime', column: 'read_time' },
      { key: 'gradient', column: 'gradient' },
      { key: 'icon', column: 'icon' },
      { key: 'author', column: 'author' },
      { key: 'url', column: 'url' },
      { key: 'imageUrl', column: 'image_url' },
      { key: 'tags', column: 'tags', kind: 'json' },
      { key: 'content', column: 'content', kind: 'json' },
      { key: 'contentHtml', column: 'content_html' },
    ],
  },
  repos: {
    table: 'repos',
    idKey: 'name',
    idColumn: 'name',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'name', column: 'name' },
      { key: 'description', column: 'description' },
      { key: 'language', column: 'language' },
      { key: 'languageColor', column: 'language_color' },
      { key: 'stars', column: 'stars' },
      { key: 'forks', column: 'forks' },
      { key: 'url', column: 'url' },
      { key: 'visibility', column: 'visibility' },
    ],
  },
};

function encodeValue(value: unknown, kind: ColumnKind = 'text'): unknown {
  switch (kind) {
    case 'json':
      return JSON.stringify(value ?? null);
    case 'bool':
      return value ? 1 : 0;
    case 'int': {
      const numeric = Number(value ?? 0);
      return Number.isFinite(numeric) ? Math.trunc(numeric) : 0;
    }
    default:
      return value == null ? '' : String(value);
  }
}

function decodeValue(value: unknown, kind: ColumnKind = 'text'): unknown {
  switch (kind) {
    case 'json': {
      if (typeof value !== 'string' || value.length === 0) return null;
      try {
        return JSON.parse(value);
      } catch {
        return null;
      }
    }
    case 'bool':
      return Number(value ?? 0) !== 0;
    case 'int':
      return Number(value ?? 0);
    default:
      return value == null ? '' : String(value);
  }
}

function rowToItem(def: CollectionDef, row: Record<string, unknown>): Record<string, unknown> {
  const item: Record<string, unknown> = {};
  for (const column of def.columns) {
    item[column.key] = decodeValue(row[column.column], column.kind);
  }
  return item;
}

function parseJson<T>(value: unknown, fallback: T): T {
  if (typeof value !== 'string' || value.length === 0) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function listItems(name: CollectionName): Record<string, unknown>[] {
  const def = collectionDefs[name];
  const rows = db
    .prepare(`SELECT * FROM ${def.table} ORDER BY ${def.orderBy}`)
    .all();
  return rows.map((row) => rowToItem(def, row));
}

export function getItem(name: CollectionName, id: string): Record<string, unknown> | null {
  const def = collectionDefs[name];
  const row = db.prepare(`SELECT * FROM ${def.table} WHERE ${def.idColumn} = ?`).get(id);
  return row ? rowToItem(def, row) : null;
}

export function createItem(name: CollectionName, item: Record<string, unknown>): Record<string, unknown> {
  const def = collectionDefs[name];
  const nextRow = db
    .prepare(`SELECT COALESCE(MAX(sort_order), 0) + 1 AS next FROM ${def.table}`)
    .get();
  const nextSort = Number(nextRow?.next ?? 1);

  const columns = def.columns;
  const placeholders = columns.map(() => '?').join(', ');
  const values = columns.map((column) => encodeValue(item[column.key], column.kind));

  db.prepare(
    `INSERT INTO ${def.table} (${columns.map((column) => column.column).join(', ')}, sort_order)
     VALUES (${placeholders}, ?)`,
  ).run(...values, nextSort);

  return getItem(name, String(item[def.idKey] ?? '')) ?? {};
}

export function updateItem(
  name: CollectionName,
  id: string,
  item: Record<string, unknown>,
): Record<string, unknown> | null {
  const def = collectionDefs[name];
  const columns = def.columns.filter((column) => column.column !== def.idColumn);
  if (columns.length > 0) {
    const assignments = columns.map((column) => `${column.column} = ?`).join(', ');
    const values = columns.map((column) => encodeValue(item[column.key], column.kind));
    db.prepare(`UPDATE ${def.table} SET ${assignments} WHERE ${def.idColumn} = ?`).run(
      ...values,
      id,
    );
  }
  return getItem(name, id);
}

export function deleteItem(name: CollectionName, id: string): boolean {
  const def = collectionDefs[name];
  const result = db.prepare(`DELETE FROM ${def.table} WHERE ${def.idColumn} = ?`).run(id);
  return Number(result.changes) > 0;
}

export function countRows(table: string): number {
  const row = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get();
  return Number(row?.count ?? 0);
}

export function countFeaturedProjects(): number {
  const row = db.prepare('SELECT COUNT(*) AS count FROM projects WHERE featured = 1').get();
  return Number(row?.count ?? 0);
}

export function countSkillsByCategory(): Record<string, number> {
  const rows = db
    .prepare('SELECT category, COUNT(*) AS count FROM skills GROUP BY category')
    .all() as { category?: unknown; count?: unknown }[];

  const result: Record<string, number> = {
    frontend: 0,
    backend: 0,
    database: 0,
    devops: 0,
    tools: 0,
  };

  for (const row of rows) {
    result[String(row.category ?? '')] = Number(row.count ?? 0);
  }
  return result;
}

function mapProfile(row: Record<string, unknown>): Profile {
  return {
    name: String(row.name ?? ''),
    handle: String(row.handle ?? ''),
    role: String(row.role ?? ''),
    tagline: String(row.tagline ?? ''),
    bio: String(row.bio ?? ''),
    email: String(row.email ?? ''),
    phone: String(row.phone ?? ''),
    location: String(row.location ?? ''),
    yearsExperience: Number(row.years_experience ?? 0),
    available: Number(row.available ?? 0) !== 0,
    resumeUrl: String(row.resume_url ?? ''),
    avatarUrl: String(row.avatar_url ?? ''),
    heroTech: parseJson(row.hero_tech, [] as Profile['heroTech']),
    social: parseJson(row.social, [] as Profile['social']),
    roles: parseJson(row.roles, [] as string[]),
    stats: parseJson(row.stats, [] as Profile['stats']),
    highlights: parseJson(row.highlights, [] as Profile['highlights']),
  };
}

export function getProfile(): Profile {
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  if (!row) throw new Error('Profile has not been seeded');
  return mapProfile(row);
}

export function updateProfile(profile: Profile): Profile {
  db.prepare(
    `UPDATE profile SET
       name = ?, handle = ?, role = ?, tagline = ?, bio = ?, email = ?, phone = ?, location = ?,
       years_experience = ?, available = ?, resume_url = ?, avatar_url = ?, hero_tech = ?,
       social = ?, roles = ?, stats = ?, highlights = ?
     WHERE id = 1`,
  ).run(
    profile.name,
    profile.handle,
    profile.role,
    profile.tagline,
    profile.bio,
    profile.email,
    profile.phone,
    profile.location,
    profile.yearsExperience,
    profile.available ? 1 : 0,
    profile.resumeUrl,
    profile.avatarUrl,
    JSON.stringify(profile.heroTech),
    JSON.stringify(profile.social),
    JSON.stringify(profile.roles),
    JSON.stringify(profile.stats),
    JSON.stringify(profile.highlights),
  );
  return getProfile();
}

function mapGithub(row: Record<string, unknown>): GithubStats {
  return {
    handle: String(row.handle ?? ''),
    role: String(row.role ?? ''),
    repos: String(row.repos ?? ''),
    stars: String(row.stars ?? ''),
    followers: String(row.followers ?? ''),
    contributions: String(row.contributions ?? ''),
    profileUrl: String(row.profile_url ?? ''),
    contributionsLastYear: String(row.contributions_last_year ?? ''),
    graph: parseJson(row.graph, [] as number[]),
    sectionEyebrow: String(row.section_eyebrow ?? '07. GITHUB'),
    sectionTitle: String(row.section_title ?? 'My'),
    sectionHighlight: String(row.section_highlight ?? 'Open Source'),
    sectionSubtitle: String(
      row.section_subtitle ?? 'Contributions and repositories on GitHub',
    ),
    activityTitle: String(row.activity_title ?? 'Contribution Activity'),
    profileLabel: String(row.profile_label ?? 'View Profile'),
    reposLabel: String(row.repos_label ?? 'Repos'),
    starsLabel: String(row.stars_label ?? 'Stars'),
    followersLabel: String(row.followers_label ?? 'Followers'),
  };
}

export function getGithub(): GithubStats {
  const row = db.prepare('SELECT * FROM github WHERE id = 1').get();
  if (!row) throw new Error('GitHub stats have not been seeded');
  return mapGithub(row);
}

export function updateGithub(stats: GithubStats): GithubStats {
  db.prepare(
    `UPDATE github SET
       handle = ?, role = ?, repos = ?, stars = ?, followers = ?, contributions = ?,
       profile_url = ?, contributions_last_year = ?, graph = ?, section_eyebrow = ?,
       section_title = ?, section_highlight = ?, section_subtitle = ?, activity_title = ?,
       profile_label = ?, repos_label = ?, stars_label = ?, followers_label = ?
     WHERE id = 1`,
  ).run(
    stats.handle,
    stats.role,
    stats.repos,
    stats.stars,
    stats.followers,
    stats.contributions,
    stats.profileUrl,
    stats.contributionsLastYear,
    JSON.stringify(stats.graph),
    stats.sectionEyebrow,
    stats.sectionTitle,
    stats.sectionHighlight,
    stats.sectionSubtitle,
    stats.activityTitle,
    stats.profileLabel,
    stats.reposLabel,
    stats.starsLabel,
    stats.followersLabel,
  );
  return getGithub();
}

export function getBlogPost(id: string): BlogPost | null {
  return getItem('blog', id) as unknown as BlogPost | null;
}

export function getPortfolioData(): PortfolioData {
  return {
    profile: getProfile(),
    skills: listItems('skills') as unknown as Skill[],
    skillGroups: listItems('skill-groups') as unknown as SkillGroup[],
    projects: listItems('projects') as unknown as Project[],
    experience: listItems('experience') as unknown as Experience[],
    education: listItems('education') as unknown as Education[],
    blog: listItems('blog') as unknown as BlogPost[],
    repos: listItems('repos') as unknown as Repo[],
    github: getGithub(),
  };
}
