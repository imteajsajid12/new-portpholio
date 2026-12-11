import { blog as fallbackBlog, portfolio as fallbackData, profile as fallbackProfile } from './data';
import type { BlogPost, PortfolioData, Profile } from './types';

const API_URL = (() => {
  const bound = process.env.BACKEND_URL?.trim();
  if (bound) return bound.replace(/\/$/, '');
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, '');
  return 'http://localhost:4000';
})();

async function fetchJson<T>(path: string, timeoutMs = 3000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_URL}${path}`, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Loads the public profile used for branding, navigation and page metadata.
 */
export async function getProfile(): Promise<Profile> {
  const data = await fetchJson<Profile>('/api/profile');
  return data ?? fallbackProfile;
}

/**
 * Loads the full portfolio payload from the backend API.
 * Falls back to bundled content so the site always renders,
 * even when the API is unreachable.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  const data = await fetchJson<PortfolioData>('/api/portfolio');
  return data ?? fallbackData;
}

/**
 * Loads all blog posts (used for the index and "related" lists).
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const data = await fetchJson<BlogPost[]>('/api/blog');
  return data ?? fallbackBlog;
}

/**
 * Loads a single blog post by id/slug, falling back to bundled content.
 */
export async function getBlogPost(id: string): Promise<BlogPost | null> {
  const data = await fetchJson<BlogPost>(`/api/blog/${encodeURIComponent(id)}`);
  if (data) return data;
  return fallbackBlog.find((post) => post.id === id) ?? null;
}

export const apiBaseUrl = API_URL;
