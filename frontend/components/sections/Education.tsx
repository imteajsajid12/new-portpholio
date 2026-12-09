import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EducationCard } from '@/components/cards/EducationCard';
import type { Education as EducationType } from '@/lib/types';

export function Education({ items }: { items: EducationType[] }) {
  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow="03. EDUCATION"
            title="Academic"
            highlight="Background"
            subtitle="My educational journey and qualifications"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <EducationCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
