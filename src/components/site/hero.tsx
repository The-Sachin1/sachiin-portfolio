import { ArrowRight, Boxes, MapPin, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { site } from "@/lib/site-data";

export function Hero() {
  return (
    <section
      id="about"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-emerald/10 blur-[110px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald">
              <span aria-hidden className="emoji">
                🟢
              </span>
              <span className="text-emerald">
                Available for Custom Websites &amp; Web Apps — 48-Hr Fast
                Delivery
              </span>
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              I Build{" "}
              <span className="text-gradient">Fast, Custom Websites</span> &amp;
              AI-Powered Web Apps That Convert.
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Hi, I&rsquo;m Sachiin — a Frontend &amp; Web Developer specializing in
              responsive business websites, real-time WebRTC apps, and
              client-side AI tools. Clean code, zero bloat, deployed live in
              days.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-cyan px-6 text-sm font-semibold text-background transition-all hover:bg-cyan/85 hover:shadow-[0_0_30px_-6px_rgba(0,229,255,0.75)]"
              >
                Hire Me / Get a Free Quote
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#work"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-6 text-sm font-semibold text-foreground transition-all hover:border-cyan/40 hover:text-cyan"
              >
                <Boxes className="size-4" />
                Explore Live Projects
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="glass glass-hover rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 font-display text-xl font-bold text-cyan">
                S
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  {site.fullName}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                  {site.role}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald" />
                <div>
                  <dt className="text-foreground">Delivery</dt>
                  <dd className="text-muted-foreground">
                    Custom builds live in 48 hours
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-emerald" />
                <div>
                  <dt className="text-foreground">Based in</dt>
                  <dd className="text-muted-foreground">{site.location}</dd>
                </div>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
