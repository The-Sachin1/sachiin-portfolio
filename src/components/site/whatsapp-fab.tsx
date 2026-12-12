import { MessageCircle } from "lucide-react";

import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-data";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick chat on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-emerald/40 bg-emerald/15 px-4 text-emerald shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] backdrop-blur-xl transition-all hover:bg-emerald/25 hover:shadow-[0_12px_36px_-8px_rgba(16,185,129,0.85)] sm:right-6 sm:bottom-6"
    >
      <span className="relative flex size-6 items-center justify-center">
        <MessageCircle className="size-5" />
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald opacity-70" />
        </span>
      </span>
      <span className="hidden text-sm font-semibold sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
