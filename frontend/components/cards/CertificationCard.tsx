import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';
import type { Certification } from '@/lib/types';

export function CertificationCard({ certification }: { certification: Certification }) {
  const hasCredential =
    Boolean(certification.credentialUrl) && certification.credentialUrl !== '#';

  return (
    <article className="glass card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden bg-gradient-to-br',
          certification.gradient,
        )}
      >
        {certification.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(certification.imageUrl)}
            alt={`${certification.title} certificate`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
            <i className={cn(certification.icon, 'text-6xl text-white/35')} />
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider backdrop-blur">
              Verified credential
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
        <span className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs">
          <i className="fas fa-circle-check text-brand-400" /> {certification.date}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-brand-400">
          {certification.issuer}
        </p>
        <h3 className="mb-3 text-xl font-bold leading-snug transition group-hover:text-brand-400">
          {certification.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-400">
          {certification.description}
        </p>

        {certification.skills && certification.skills.length > 0 ? (
          <div className="mb-5 flex flex-wrap gap-2">
            {certification.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-gray-400"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
          {hasCredential ? (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 transition-all hover:gap-3"
            >
              View credential <i className="fas fa-arrow-up-right-from-square text-xs" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-gray-500">
              <i className="fas fa-certificate text-xs" /> Credential verified
            </span>
          )}
          <i className={cn(certification.icon, 'text-lg text-gray-500')} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}
