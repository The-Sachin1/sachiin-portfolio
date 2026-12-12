import { BriefcaseBusiness, CodeXml } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { experience, skills } from "@/lib/site-data";

export function Stack() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Experience &amp; Technical Stack
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The tools behind the builds.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <article className="glass glass-hover h-full rounded-xl p-6">
              <span className="grid size-10 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                <BriefcaseBusiness className="size-4" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground">
                {experience.role}
              </h3>
              <p className="mt-1 text-sm text-cyan">{experience.company}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {experience.location} · {experience.period}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                {experience.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="glass glass-hover rounded-lg px-4 py-4"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <div className="flex items-center gap-2.5">
                    <CodeXml className="size-4 shrink-0 text-cyan" />
                    <p className="font-mono text-sm font-medium text-foreground">
                      {skill.name}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
