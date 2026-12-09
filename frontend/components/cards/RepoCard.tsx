import { cn } from '@/lib/utils';
import type { Repo } from '@/lib/types';

export function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a href={repo.url} className="glass card-hover group block rounded-2xl p-5">
      <div className="mb-3 flex items-start justify-between">
        <i className="fas fa-book text-brand-400" />
        <span className="text-xs text-gray-400">{repo.visibility}</span>
      </div>
      <h4 className="mb-2 font-bold transition group-hover:text-brand-400">{repo.name}</h4>
      <p className="mb-4 text-sm leading-relaxed text-gray-400">{repo.description}</p>
      <div className="flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1">
          <span className={cn('h-3 w-3 rounded-full', repo.languageColor)} /> {repo.language}
        </span>
        <span className="flex items-center gap-1">
          <i className="fas fa-star text-yellow-400" /> {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <i className="fas fa-code-branch text-gray-400" /> {repo.forks}
        </span>
      </div>
    </a>
  );
}
