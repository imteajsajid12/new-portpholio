import { cn } from '@/lib/utils';
import type { BlogPost } from '@/lib/types';

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="glass card-hover group overflow-hidden rounded-2xl">
      <div className={cn('relative aspect-video overflow-hidden bg-gradient-to-br', post.gradient)}>
        <div className="absolute inset-0 flex items-center justify-center">
          <i
            className={cn(post.icon, 'text-8xl text-white/30 transition-transform duration-500 group-hover:scale-110')}
          />
        </div>
        <div className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs">
          <i className={cn(post.categoryIcon, post.categoryAccent, 'mr-1')} /> {post.category}
        </div>
      </div>
      <div className="p-6">
        <div className="mb-3 flex items-center gap-4 text-xs text-gray-400">
          <span>
            <i className="far fa-calendar mr-1" /> {post.date}
          </span>
          <span>
            <i className="far fa-clock mr-1" /> {post.readTime}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-bold transition group-hover:text-brand-400">{post.title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-xs font-bold">
              A
            </div>
            <span className="text-sm">{post.author}</span>
          </div>
          <a
            href={post.url}
            className="flex items-center gap-1 text-sm font-medium text-brand-400 transition-all hover:gap-2"
          >
            Read <i className="fas fa-arrow-right text-xs" />
          </a>
        </div>
      </div>
    </article>
  );
}
