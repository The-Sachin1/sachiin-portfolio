import { ArrowUpRight, Code2, Radio } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { projects, type Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function LinkPill({
  href,
  label,
  icon,
  accent,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  accent: Project["accent"];
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-all",
        accent === "cyan"
          ? "border-cyan/30 text-cyan hover:border-cyan/60 hover:bg-cyan/10"
          : "border-emerald/30 text-emerald hover:border-emerald/60 hover:bg-emerald/10",
      )}
    >
      {icon}
      {label}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Featured Live Work
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Shipped, deployed, and running live.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Every project below is live on the internet — open the demos, read
            the code, and judge the work yourself.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 70}>
              <article className="glass glass-hover group relative flex h-full flex-col rounded-xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                      {project.index}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-sm font-medium",
                        project.accent === "cyan" ? "text-cyan" : "text-emerald",
                      )}
                    >
                      {project.tagline}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-lg border",
                      project.accent === "cyan"
                        ? "border-cyan/30 bg-cyan/10 text-cyan"
                        : "border-emerald/30 bg-emerald/10 text-emerald",
                    )}
                  >
                    <Radio className="size-4" />
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {project.liveUrl && (
                    <LinkPill
                      href={project.liveUrl}
                      label={project.liveLabel ?? "Live Demo"}
                      accent={project.accent}
                      icon={<Radio className="size-3.5" />}
                    />
                  )}
                  {project.codeUrl && (
                    <LinkPill
                      href={project.codeUrl}
                      label={project.codeLabel ?? "Code"}
                      accent={project.accent}
                      icon={<Code2 className="size-3.5" />}
                    />
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
