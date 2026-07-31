"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import type { EmbedSlot } from "@/lib/nav";

/**
 * Renders one Caspio DataPage.
 *
 * Two supported ways to go live (pick whichever Caspio gives you):
 *
 * 1. Deploy URL (simplest) — set `embedSrc` to the DataPage's deploy URL,
 *    e.g. "https://c0bkr285.caspio.com/dp/b1b3300040905445308d4acb8395".
 *    It's rendered in a sandboxed <iframe>.
 *
 * 2. Embed script — if Caspio only gives you a <script src="...caspio.com/scripts/embed.js"
 *    data-...></script> snippet, paste the *script tag itself* as a string
 *    into `embedSrc`. It will be injected and executed client-side.
 *
 * Until embedSrc is set, a labeled placeholder renders instead so the page
 * layout can be reviewed before Caspio content is wired in.
 */
export function CaspioEmbed({ slot }: { slot: EmbedSlot }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  const isScript = slot.embedSrc?.trim().startsWith("<script");
  const isUrl = !!slot.embedSrc && !isScript;

  useEffect(() => {
    if (!isScript || !slot.embedSrc || !containerRef.current) return;
    const container = containerRef.current;
    container.innerHTML = slot.embedSrc;
    // Re-execute any <script> tags injected via innerHTML (browsers won't
    // run them automatically when set this way).
    const scripts = Array.from(container.querySelectorAll("script"));
    scripts.forEach((oldScript) => {
      const newScript = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) =>
        newScript.setAttribute(attr.name, attr.value)
      );
      newScript.text = oldScript.text;
      oldScript.replaceWith(newScript);
    });
    setLoading(false);
  }, [isScript, slot.embedSrc]);

  if (!slot.embedSrc) {
    return <EmptySlotPlaceholder title={slot.title} />;
  }

  if (isUrl) {
    return (
      <div className="relative min-h-[220px] w-full">
        {loading && <LoadingSkeleton />}
        <iframe
          src={slot.embedSrc}
          title={slot.title}
          onLoad={() => setLoading(false)}
          className="min-h-[220px] w-full border-0"
          style={{ height: "100%" }}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-[220px] w-full">
      {loading && <LoadingSkeleton />}
      <div ref={containerRef} className="caspio-embed w-full overflow-x-auto" />
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-2.5 p-4">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-8 w-full animate-shimmer rounded-md bg-gradient-to-r from-ink-100 via-ink-50 to-ink-100 bg-[length:1400px_100%]"
        />
      ))}
    </div>
  );
}

function EmptySlotPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-2 p-6 text-center">
      <RefreshCw size={18} className="text-ink-300" />
      <p className="text-sm font-medium text-ink-500">
        “{title}” Caspio DataPage not connected yet
      </p>
      <p className="max-w-xs text-xs text-ink-400">
        Add the deploy URL or embed script for this slot in{" "}
        <code className="rounded bg-ink-50 px-1 py-0.5">src/lib/nav.ts</code>
      </p>
    </div>
  );
}
