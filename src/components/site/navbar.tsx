"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { navLinks, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("");

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#about"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 font-mono text-[13px] text-cyan">
            S
          </span>
          <span>
            Sachiin
            <span className="ml-1.5 align-middle font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              dev
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors",
                  active === link.href
                    ? "text-cyan"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-cyan" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-md bg-cyan px-4 py-2 text-sm font-semibold text-background transition-all hover:bg-cyan/85 hover:shadow-[0_0_24px_-6px_rgba(0,229,255,0.7)] sm:inline-flex"
          >
            Book a Build
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-10 place-items-center rounded-md border border-white/10 text-muted-foreground transition-colors hover:text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-white/10 bg-background/95 backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block border-b border-white/5 py-4 text-base transition-colors last:border-0",
                  active === link.href ? "text-cyan" : "text-foreground",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-center rounded-md bg-cyan px-4 text-sm font-semibold text-background"
            >
              Book a Build
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export function NavFooterBrand() {
  return (
    <span className="font-display text-base font-bold tracking-tight text-foreground">
      Sachiin
      <span className="ml-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {site.role}
      </span>
    </span>
  );
}
