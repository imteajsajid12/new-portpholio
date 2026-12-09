const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

/**
 * Resolves a stored asset path (for example an uploaded avatar at
 * `/uploads/abc.png`) into a URL the browser can load. Absolute URLs and
 * data/blob URLs are returned unchanged.
 */
export function assetUrl(value?: string | null): string {
  if (!value) return '';
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value;
  }
  return `${API_URL}${value.startsWith('/') ? '' : '/'}${value}`;
}
