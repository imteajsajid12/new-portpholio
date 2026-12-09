import { SkillBar } from '@/components/ui/SkillBar';
import { cn } from '@/lib/utils';
import type { Skill } from '@/lib/types';

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="glass card-hover group cursor-pointer rounded-2xl p-5">
      <div className="flex flex-col items-center gap-3 text-center">
        <i className={cn(skill.icon, skill.color, 'text-5xl transition-transform group-hover:scale-110')} />
        <div className="w-full">
          <div className="mb-2 text-sm font-medium">{skill.name}</div>
          <SkillBar level={skill.level} height="h-1.5" />
        </div>
      </div>
    </div>
  );
}
