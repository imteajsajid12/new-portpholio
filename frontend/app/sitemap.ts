import type { MetadataRoute } from 'next';
import { getPortfolioData } from '@/lib/api';
import { absoluteAssetUrl, isoDate, siteUrlFor } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getPortfolioData();
  const base = siteUrlFor(data.profile);
  const now = new Date();

  const blogEntries: MetadataRoute.Sitemap = data.blog.map((post) => {
    const image = absoluteAssetUrl(post.imageUrl, base);
    return {
      url: `${base}/blog/${encodeURIComponent(post.id)}`,
      lastModified: isoDate(post.date) ?? now,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: image ? [image] : undefined,
    };
  });

  const projectEntries: MetadataRoute.Sitemap = data.projects.map((project) => {
    const image = absoluteAssetUrl(project.imageUrl, base);
    return {
      url: `${base}/projects/${encodeURIComponent(project.id)}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
      images: image ? [image] : undefined,
    };
  });

  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
    ...projectEntries,
  ];
}
