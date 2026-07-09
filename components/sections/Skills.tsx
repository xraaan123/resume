import type { Skill } from "@/lib/types";

export default function Skills({ items }: { items: Skill[] }) {
  if (items.length === 0) return null;

  const groups = new Map<string, Skill[]>();
  for (const item of items) {
    const list = groups.get(item.category) ?? [];
    list.push(item);
    groups.set(item.category, list);
  }

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
        Skills
      </h2>
      <dl className="space-y-4">
        {Array.from(groups.entries()).map(([category, skills]) => (
          <div key={category}>
            <dt className="text-sm font-semibold text-ink">{category}</dt>
            <dd className="mt-1 text-sm text-ink/70">
              {skills.map((skill) => skill.name).join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
