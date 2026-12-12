import { Check, Sparkles } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,oklch(0.8442_0.1457_209.29/0.07),transparent_70%)]"
      />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Freelance Services
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Transparent pricing. No surprises.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Pick a package, send the brief, and get a working site live in
            days — not weeks.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 70} className="h-full">
              <article
                className={cn(
                  "glass glass-hover relative flex h-full flex-col rounded-xl p-6",
                  service.featured &&
                    "border-cyan/30 shadow-[0_0_44px_-20px_rgba(0,229,255,0.55)]",
                )}
              >
                {service.badge && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan">
                    <Sparkles className="size-3" />
                    {service.badge}
                  </span>
                )}

                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                    {service.price}
                  </span>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {service.priceNote}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 inline-flex min-h-11 items-center justify-center rounded-md border px-4 text-sm font-semibold transition-all",
                    service.featured
                      ? "border-cyan bg-cyan text-background hover:bg-cyan/85 hover:shadow-[0_0_24px_-6px_rgba(0,229,255,0.7)]"
                      : "border-white/15 bg-white/[0.03] text-foreground hover:border-cyan/40 hover:text-cyan",
                  )}
                >
                  Start this build
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
