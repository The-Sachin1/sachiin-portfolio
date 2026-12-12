"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  CheckCircle2,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { toast } from "sonner";

import { submitInquiry } from "@/app/actions";
import { Reveal } from "@/components/site/reveal";
import { initialInquiryState } from "@/lib/inquiry";
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { budgetRanges, projectTypes, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const contactCards = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    accent: "cyan",
  },
  {
    label: "WhatsApp / Phone",
    value: site.phoneDisplay,
    href: `https://wa.me/${site.phone}`,
    icon: MessageCircle,
    accent: "emerald",
  },
  {
    label: "GitHub",
    value: "The-Sachin1",
    href: site.github,
    icon: Github,
    accent: "cyan",
  },
  {
    label: "Location",
    value: site.location,
    href: undefined,
    icon: MapPin,
    accent: "emerald",
  },
];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}

export function Contact() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialInquiryState,
  );
  const [projectType, setProjectType] = React.useState("");
  const [budget, setBudget] = React.useState("");
  const [showSuccess, setShowSuccess] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  const wasPending = React.useRef(false);
  React.useEffect(() => {
    if (wasPending.current && !isPending && state.status === "success") {
      setShowSuccess(true);
      formRef.current?.reset();
      setProjectType("");
      setBudget("");
      toast.success("Brief ready — send it to me below.");
    }
    wasPending.current = isPending;
  }, [isPending, state.status]);

  React.useEffect(() => {
    if (state.status !== "error") return;
    const firstError = formRef.current?.querySelector<HTMLElement>(
      "[data-field-error='true']",
    );
    firstError?.focus();
    firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  const fieldError = (key: string) => state.errors[key];

  return (
    <section id="contact" className="relative scroll-mt-24 py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_50%_100%,oklch(0.6959_0.1491_162.48/0.08),transparent_70%)]"
      />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Direct Contact
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tell me what you&rsquo;re building.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Send the brief and get a reply with scope, timeline, and a fixed
            price.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="order-2 lg:order-1">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const inner = (
                  <>
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-lg border",
                        card.accent === "cyan"
                          ? "border-cyan/30 bg-cyan/10 text-cyan"
                          : "border-emerald/30 bg-emerald/10 text-emerald",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {card.label}
                      </span>
                      <span className="mt-1 block truncate font-mono text-sm text-foreground">
                        {card.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <div
                    key={card.label}
                    className="glass glass-hover flex items-center gap-3 rounded-lg px-4 py-4"
                  >
                    {card.href ? (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          card.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={90} className="order-1 lg:order-2">
            <div className="glass rounded-xl p-6">
              {showSuccess ? (
                <div className="flex flex-col items-start gap-4 py-2">
                  <span className="grid size-12 place-items-center rounded-full border border-emerald/40 bg-emerald/10 text-emerald">
                    <CheckCircle2 className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                      Thanks{state.name ? `, ${state.name}` : ""} — your brief
                      is ready.
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Send it through whichever channel you prefer and I&rsquo;ll
                      reply with scope, timeline, and a fixed price.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    {state.whatsappUrl && (
                      <a
                        href={state.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald px-4 text-sm font-semibold text-background transition-all hover:bg-emerald/85"
                      >
                        <MessageCircle className="size-4" />
                        Send on WhatsApp
                      </a>
                    )}
                    {state.emailUrl && (
                      <a
                        href={state.emailUrl}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/15 px-4 text-sm font-semibold text-foreground transition-all hover:border-cyan/40 hover:text-cyan"
                      >
                        <Mail className="size-4" />
                        Send by email
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowSuccess(false)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <RotateCcw className="size-4" />
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} action={formAction} noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Your name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        required
                        minLength={2}
                        aria-invalid={Boolean(fieldError("name"))}
                        data-field-error={Boolean(fieldError("name"))}
                        className="mt-2 h-11 bg-white/[0.03]"
                      />
                      <FieldError id="name-error" message={fieldError("name")} />
                    </div>

                    <div>
                      <Label htmlFor="contact-detail">Email or WhatsApp</Label>
                      <Input
                        id="contact-detail"
                        name="contact"
                        type="text"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        required
                        aria-invalid={Boolean(fieldError("contact"))}
                        data-field-error={Boolean(fieldError("contact"))}
                        className="mt-2 h-11 bg-white/[0.03]"
                      />
                      <FieldError
                        id="contact-error"
                        message={fieldError("contact")}
                      />
                    </div>

                    <div>
                      <Label htmlFor="project-type">Project type</Label>
                      <input type="hidden" name="projectType" value={projectType} />
                      <Select
                        value={projectType}
                        onValueChange={setProjectType}
                      >
                        <SelectTrigger
                          id="project-type"
                          className="mt-2 h-11 w-full bg-white/[0.03]"
                          data-field-error={Boolean(fieldError("projectType"))}
                        >
                          <SelectValue placeholder="Choose a project type" />
                        </SelectTrigger>
                        <SelectContent>
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FieldError
                        id="projectType-error"
                        message={fieldError("projectType")}
                      />
                    </div>

                    <div>
                      <Label htmlFor="budget-range">Budget</Label>
                      <input type="hidden" name="budget" value={budget} />
                      <Select value={budget} onValueChange={setBudget}>
                        <SelectTrigger
                          id="budget-range"
                          className="mt-2 h-11 w-full bg-white/[0.03]"
                          data-field-error={Boolean(fieldError("budget"))}
                        >
                          <SelectValue placeholder="Pick a budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FieldError id="budget-error" message={fieldError("budget")} />
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="message">Project details</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      placeholder="What are you building, who is it for, and when do you need it live?"
                      aria-invalid={Boolean(fieldError("message"))}
                      data-field-error={Boolean(fieldError("message"))}
                      className="mt-2 bg-white/[0.03]"
                    />
                    <FieldError id="message-error" message={fieldError("message")} />
                  </div>

                  {state.status === "error" && state.message && (
                    <p
                      role="alert"
                      className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                      {state.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isPending}
                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-cyan px-6 text-sm font-semibold text-background transition-all hover:bg-cyan/85 hover:shadow-[0_0_30px_-6px_rgba(0,229,255,0.75)] disabled:opacity-70 sm:w-auto"
                  >
                    {isPending ? (
                      <>
                        <Spinner className="size-4" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        Send project inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
