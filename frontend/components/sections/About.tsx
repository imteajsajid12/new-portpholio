import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatCounter } from '@/components/ui/StatCounter';
import { cn } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow="01. ABOUT ME"
            title="Get to"
            highlight="know me"
            subtitle="A brief introduction about who I am and what I do"
          />
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500 to-cyan-500 opacity-30 blur-2xl" />
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600/20 to-cyan-500/20 glass p-1">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-slate-900">
                  <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="aboutBg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e1b4b" />
                        <stop offset="100%" stopColor="#0c4a6e" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="400" fill="url(#aboutBg)" />
                    <rect x="0" y="300" width="400" height="100" fill="#0f172a" />
                    <rect x="130" y="220" width="140" height="90" rx="4" fill="#1e293b" />
                    <rect x="140" y="230" width="120" height="70" fill="#06b6d4" opacity="0.3" />
                    <rect x="150" y="240" width="60" height="3" fill="#8b5cf6" />
                    <rect x="150" y="250" width="80" height="3" fill="#22d3ee" />
                    <rect x="150" y="260" width="50" height="3" fill="#8b5cf6" />
                    <rect x="150" y="270" width="70" height="3" fill="#22d3ee" />
                    <rect x="150" y="280" width="40" height="3" fill="#8b5cf6" />
                    <ellipse cx="320" cy="290" rx="20" ry="5" fill="#4a2c1a" />
                    <rect x="300" y="260" width="40" height="35" rx="3" fill="#6b4423" />
                    <path
                      d="M 340 270 Q 355 275 355 285 Q 355 295 340 290"
                      stroke="#6b4423"
                      strokeWidth="3"
                      fill="none"
                    />
                    <rect x="50" y="270" width="30" height="35" rx="2" fill="#8b5cf6" />
                    <ellipse cx="65" cy="260" rx="20" ry="25" fill="#10b981" />
                    <ellipse cx="55" cy="250" rx="12" ry="18" fill="#059669" />
                    <ellipse cx="75" cy="255" rx="12" ry="18" fill="#059669" />
                    <circle cx="50" cy="80" r="2" fill="#fff" opacity="0.6" />
                    <circle cx="350" cy="60" r="2" fill="#fff" opacity="0.6" />
                    <circle cx="320" cy="140" r="1.5" fill="#fff" opacity="0.5" />
                    <circle cx="80" cy="150" r="1.5" fill="#fff" opacity="0.5" />
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl glass p-5">
                <div className="text-4xl font-bold gradient-text">{profile.yearsExperience}+</div>
                <div className="text-xs text-gray-400">
                  Years of
                  <br />
                  Experience
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" className="lg:col-span-3">
            <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
              A dedicated <span className="gradient-text">Software Engineer</span> based in San
              Francisco 🌉
            </h3>
            <p className="mb-4 leading-relaxed text-gray-400">
              As a Full-Stack Software Engineer, I specialize in building exceptional digital
              experiences that are fast, accessible, and visually appealing. With over{' '}
              {profile.yearsExperience} years of experience, I&apos;ve had the privilege of working
              with startups and established companies to bring their ideas to life.
            </p>
            <p className="mb-6 leading-relaxed text-gray-400">
              My journey in tech started with curiosity about how things work on the web, and has
              evolved into a deep passion for crafting clean, maintainable code. I believe great
              software is not just about functionality — it&apos;s about the experience, the details,
              and the impact it creates.
            </p>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              {profile.highlights.map((item, index) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl',
                      index % 2 === 0 ? 'bg-brand-500/20' : 'bg-cyan-500/20',
                    )}
                  >
                    <i
                      className={cn(
                        item.icon,
                        index % 2 === 0 ? 'text-brand-400' : 'text-cyan-400',
                      )}
                    />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">{item.label}</div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass card-hover rounded-2xl p-5 text-center"
                >
                  <StatCounter value={stat.value} className="mb-1 text-3xl" />
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
