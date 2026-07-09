import type { Education as EducationItem } from "@/lib/types";
import { formatYearRange } from "@/lib/format";

export default function Education({ items }: { items: EducationItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
        Education
      </h2>
      <div className="space-y-6">
        {items.map((edu) => {
          const degreeLine = [edu.degree, edu.field].filter(Boolean).join(", ");
          return (
            <div key={edu.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-lg text-ink">{edu.school}</h3>
                <span className="whitespace-nowrap text-sm text-ink/60">
                  {formatYearRange(edu.start_date, edu.end_date)}
                </span>
              </div>
              {edu.gpa && (
                <p className="text-sm font-semibold text-ink">GPA {edu.gpa}</p>
              )}
              {degreeLine && <p className="text-sm text-ink/70">{degreeLine}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
