import type { Metadata } from 'next';
import { Background } from '@/components/layout/Background';
import { BlogHeader } from '@/components/blog/BlogHeader';
import { BlogCard } from '@/components/cards/BlogCard';
import { Pagination } from '@/components/ui/Pagination';
import { Reveal } from '@/components/ui/Reveal';
import { getBlogPage, getProfile } from '@/lib/api';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 9;

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Thoughts, tutorials, and insights on software engineering, cloud, and product.',
};

interface BlogIndexProps {
  searchParams: { page?: string };
}

function parsePage(value: string | undefined): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const page = parsePage(searchParams.page);
  const [profile, { posts, meta }] = await Promise.all([
    getProfile(),
    getBlogPage(page, PAGE_SIZE),
  ]);

  return (
    <>
      <Background />
      <BlogHeader name={profile.name} backHref="/" backLabel="Portfolio" />

      <main className="relative px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-14 text-center">
            <span className="mb-3 inline-block font-mono text-sm text-brand-400">
              THE BLOG
            </span>
            <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
              All <span className="gradient-text">Articles</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-400">
              Deep dives, practical tutorials, and lessons learned while building for the web.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-gray-400">
              <i className="fas fa-newspaper text-brand-400" />
              {meta.total} {meta.total === 1 ? 'article' : 'articles'}
            </span>
          </Reveal>

          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={post.id} delay={index * 80}>
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl px-6 py-16 text-center">
              <i className="fas fa-pen-nib mb-4 text-4xl text-brand-400" />
              <h2 className="mb-2 text-xl font-bold">No articles yet</h2>
              <p className="text-sm text-gray-400">New writing is on the way. Check back soon.</p>
            </div>
          )}

          <Pagination meta={meta} basePath="/blog" className="mt-14" />
        </div>
      </main>
    </>
  );
}
