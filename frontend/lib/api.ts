import { portfolio as fallbackData } from './data';
import type { PortfolioData } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function fetchJson<T>(path: string, timeoutMs = 3000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_URL}${path}`, {
      signal: controller.signal,
      next: { revalidate: 60 },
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
 * Loads the full portfolio payload from the backend API.
 * Falls back to bundled content so the site always renders,
 * even when the API is unreachable.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  const data = await fetchJson<PortfolioData>('/api/portfolio');
  return data ?? fallbackData;
}

export const apiBaseUrl = API_URL;
