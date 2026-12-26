import type { Project } from "@/data/projects";

/*
 * Traction figures on project cards (owner, 2026-12-26). At most two, so a
 * card stays a card and not a dashboard, always with the month they were
 * true and, where the figures are the client's own claims, whose they are.
 */
export function ProjectStats({ project, size = "sm" }: { project: Project; size?: "sm" | "lg" }) {
  const stats = project.stats;
  if (!stats || stats.items.length === 0) return null;

  return (
    <div className="relative mt-6">
      <dl className="flex flex-wrap gap-x-8 gap-y-3">
        {stats.items.slice(0, 2).map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd
              className={`font-heading leading-none tracking-tight text-foreground ${
                size === "lg" ? "text-4xl md:text-5xl" : "text-3xl"
              }`}
            >
              {s.value}
            </dd>
            <dd aria-hidden="true" className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2.5 font-mono text-[10px] text-muted-foreground/70">
        {stats.asOf}
        {stats.source ? ` · ${stats.source}` : ""}
      </p>
    </div>
  );
}
