import type { Experience as ExperienceItem } from "@/lib/types";
import { formatDateRange } from "@/lib/format";

export default function Experience({ items }: { items: ExperienceItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
        Experience
      </h2>
      <div className="space-y-8">
        {items.map((exp) => (
          <div key={exp.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-lg text-ink">
                {exp.role} · {exp.company}
              </h3>
              <span className="whitespace-nowrap text-sm text-ink/60">
                {formatDateRange(exp.start_date, exp.end_date)}
              </span>
            </div>
            {exp.client && (
              <p className="text-sm text-ink/60">On-site at {exp.client}</p>
            )}
            {exp.location && (
              <p className="text-sm text-ink/60">{exp.location}</p>
            )}
            {exp.bullets.length > 0 && (
              <ul className="mt-2 list-outside list-disc space-y-1 pl-5 leading-relaxed text-ink/80 marker:text-ink/60">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
