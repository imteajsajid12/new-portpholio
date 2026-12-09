import { cn } from '@/lib/utils';
import type { Education } from '@/lib/types';

export function EducationCard({ item }: { item: Education }) {
  const isCertified = Boolean(item.footerIcon);

  return (
    <div className="glass card-hover rounded-2xl p-6">
      <div className="mb-4 flex items-start gap-4">
        <div
          className={cn(
            'flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white',
            item.gradient,
          )}
        >
          <i className={cn(item.icon, 'text-2xl')} />
        </div>
        <div className="flex-1">
          <span className={cn('font-mono text-xs', item.accent)}>{item.period}</span>
          <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
          <p className="text-gray-400">{item.institution}</p>
        </div>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-gray-400">{item.description}</p>
      <div className="flex items-center justify-between border-t border-white/10 pt-3">
        <span className="text-xs text-gray-500">{item.footerLabel}</span>
        <span
          className={cn('font-bold', isCertified ? 'text-green-400' : 'gradient-text')}
        >
          {item.footerIcon ? <i className={cn(item.footerIcon, 'mr-1')} /> : null}
          {item.footerValue}
        </span>
      </div>
    </div>
  );
}
