import { Reveal } from '@/components/ui/Reveal';
import { Typewriter } from '@/components/ui/Typewriter';
import { SocialLinks } from '@/components/ui/SocialLinks';
import type { Profile } from '@/lib/types';

const FLOATING_TECH = [
  { icon: 'devicon-react-original', color: 'text-cyan-400', position: '-top-4 -right-4', delay: 0 },
  { icon: 'devicon-nodejs-plain', color: 'text-green-400', position: 'top-1/2 -left-8', delay: 1 },
  { icon: 'devicon-typescript-plain', color: 'text-blue-400', position: '-bottom-4 right-8', delay: 2 },
  { icon: 'devicon-python-plain', color: 'text-yellow-400', position: 'bottom-12 -left-4', delay: 3 },
];

export function Hero({ profile }: { profile: Profile }) {
  const [firstName, ...rest] = profile.name.split(' ');
  const lastName = rest.join(' ');
  const projectCount = profile.stats[0]?.value ?? 50;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-10 pt-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal direction="right" className="order-2 lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-gray-300">{profile.tagline}</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Hi, I&apos;m <span className="gradient-text">{firstName}</span>
            <br />
            <span className="gradient-text">{lastName}</span>
          </h1>

          <div className="mb-6 h-10 text-xl font-semibold text-gray-300 sm:text-2xl lg:text-3xl">
            <span>I&apos;m a </span>
            <Typewriter words={profile.roles} className="gradient-text" />
          </div>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {profile.bio}
          </p>

          <div className="mb-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn-shine glow-btn flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 font-medium text-white"
            >
              <i className="fas fa-rocket" /> View Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium transition hover:bg-white/10"
            >
              <i className="fas fa-paper-plane" /> Contact Me
            </a>
            <a
              href={profile.resumeUrl}
              className="flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium transition hover:bg-white/10"
            >
              <i className="fas fa-download" /> Resume
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Follow me</span>
            <div className="h-px w-8 bg-gray-600" />
            <SocialLinks links={profile.social} itemClassName="h-10 w-10" />
          </div>
        </Reveal>

        <Reveal direction="left" className="order-1 flex justify-center lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 opacity-30 blur-3xl" />

            <div className="relative h-72 w-72 sm:h-96 sm:w-96">
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border-2 border-dashed border-brand-500/40" />
              <div className="absolute inset-4 animate-[spin_25s_linear_infinite_reverse] rounded-full border-2 border-dashed border-cyan-400/40" />

              <div className="absolute inset-8 overflow-hidden rounded-full bg-gradient-to-br from-brand-600 to-cyan-500 p-1">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-900">
                  <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                      <linearGradient id="heroSkin" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f4c9a0" />
                        <stop offset="100%" stopColor="#e0a878" />
                      </linearGradient>
                    </defs>
                    <rect width="200" height="200" fill="url(#heroBg)" />
                    <path d="M 40 200 Q 40 150 100 140 Q 160 150 160 200 Z" fill="#1e293b" />
                    <rect x="85" y="120" width="30" height="25" fill="url(#heroSkin)" />
                    <ellipse cx="100" cy="90" rx="38" ry="45" fill="url(#heroSkin)" />
                    <path
                      d="M 62 80 Q 62 45 100 42 Q 138 45 138 80 Q 138 65 125 60 Q 115 55 100 58 Q 85 55 75 60 Q 62 65 62 80 Z"
                      fill="#2d1b10"
                    />
                    <ellipse cx="85" cy="90" rx="3" ry="4" fill="#2d1b10" />
                    <ellipse cx="115" cy="90" rx="3" ry="4" fill="#2d1b10" />
                    <path
                      d="M 88 108 Q 100 115 112 108"
                      stroke="#2d1b10"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="85" cy="90" r="10" stroke="#1e293b" strokeWidth="2" fill="none" />
                    <circle cx="115" cy="90" r="10" stroke="#1e293b" strokeWidth="2" fill="none" />
                    <line x1="95" y1="90" x2="105" y2="90" stroke="#1e293b" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              {FLOATING_TECH.map((tech) => (
                <div
                  key={tech.icon}
                  className={`absolute ${tech.position} animate-float rounded-2xl glass p-3`}
                  style={{ animationDelay: `${tech.delay}s` }}
                >
                  <i className={`${tech.icon} ${tech.color} text-3xl`} />
                </div>
              ))}
            </div>

            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl glass p-4 sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500">
                  <i className="fas fa-code text-xl text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold gradient-text">{projectCount}+</div>
                  <div className="text-xs text-gray-400">Projects Built</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-xs tracking-widest text-gray-400">SCROLL</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-gray-500 pt-2">
          <div className="h-2 w-1 animate-bounce rounded-full bg-brand-500" />
        </div>
      </div>
    </section>
  );
}
