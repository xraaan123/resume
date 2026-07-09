import type { Project } from "@/lib/types";
import { prettifyStatus } from "@/lib/format";
import GitHubIcon from "@/components/icons/GitHubIcon";
import ExternalLinkIcon from "@/components/icons/ExternalLinkIcon";

export default function Projects({ items }: { items: Project[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
        Projects
      </h2>
      <div className="space-y-6">
        {items.map((project) => (
          <div key={project.id}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-ink">{project.name}</h3>
              {project.status && (
                <span className="rounded-full border border-ink/15 px-2 py-0.5 text-xs text-ink/60">
                  {prettifyStatus(project.status)}
                </span>
              )}
            </div>
            {project.description && (
              <p className="mt-1 text-sm text-ink/70">{project.description}</p>
            )}
            {project.highlight.length > 0 && (
              <ul className="mt-2 list-outside list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/80 marker:text-ink/60">
                {project.highlight.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
            {project.tech.length > 0 && (
              <p className="mt-2 text-sm text-ink/60">
                {project.tech.join(" · ")}
              </p>
            )}
            {(project.url || project.github_url) && (
              <div className="mt-2 flex items-center gap-4 text-sm">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-accent"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    Live
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-accent"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Code
                  </a>
                )}
              </div>
            )}
            {/* TODO: render thumbnail_url once we have a design for project imagery */}
          </div>
        ))}
      </div>
    </section>
  );
}
