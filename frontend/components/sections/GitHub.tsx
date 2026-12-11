import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContributionGraph } from '@/components/cards/ContributionGraph';
import { RepoCard } from '@/components/cards/RepoCard';
import type { GithubStats, Repo } from '@/lib/types';

interface GitHubProps {
  stats: GithubStats;
  repos: Repo[];
}

const LEGEND = [
  'bg-white/5',
  'bg-brand-500/20',
  'bg-brand-500/40',
  'bg-brand-500/70',
  'bg-brand-500',
];

export function GitHub({ stats, repos }: GitHubProps) {
  const statCards = [
    { label: stats.reposLabel ?? 'Repos', value: stats.repos },
    { label: stats.starsLabel ?? 'Stars', value: stats.stars },
    { label: stats.followersLabel ?? 'Followers', value: stats.followers },
  ];

  return (
    <section id="github" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow={stats.sectionEyebrow ?? '07. GITHUB'}
            title={stats.sectionTitle ?? 'My'}
            highlight={stats.sectionHighlight ?? 'Open Source'}
            subtitle={stats.sectionSubtitle ?? 'Contributions and repositories on GitHub'}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="glass card-hover rounded-2xl p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500">
                  <i className="fab fa-github text-3xl text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">@{stats.handle}</h3>
                  <p className="text-sm text-gray-400">{stats.role}</p>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-3 gap-3">
                {statCards.map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/5 p-3 text-center">
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <a
                href={stats.profileUrl}
                className="flex w-full items-center justify-center gap-2 rounded-xl glass py-3 font-medium transition hover:bg-white/10"
              >
                <i className="fab fa-github" /> {stats.profileLabel ?? 'View Profile'}
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-2">
            <div className="glass rounded-2xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold">{stats.activityTitle ?? 'Contribution Activity'}</h3>
                <span className="text-sm text-gray-400">{stats.contributionsLastYear}</span>
              </div>

              <ContributionGraph graph={stats.graph} />

              <div className="mt-4 flex items-center justify-end gap-2 text-xs text-gray-400">
                <span>Less</span>
                {LEGEND.map((cls) => (
                  <div key={cls} className={`h-3 w-3 rounded-sm ${cls}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.length === 0 ? (
            <div className="glass rounded-2xl p-6 text-center text-sm text-gray-400 md:col-span-2 lg:col-span-3">
              <i className="fab fa-github mb-2 block text-2xl text-brand-400/70" />
              No pinned repositories yet.
            </div>
          ) : (
            repos.map((repo, index) => (
              <Reveal key={repo.name} delay={index * 100}>
                <RepoCard repo={repo} />
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
