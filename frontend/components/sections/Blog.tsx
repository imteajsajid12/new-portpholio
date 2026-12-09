import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BlogCard } from '@/components/cards/BlogCard';
import type { BlogPost } from '@/lib/types';

export function Blog({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow="06. BLOG"
            title="Latest"
            highlight="Articles"
            subtitle="Thoughts, tutorials, and insights from my journey"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 100}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
