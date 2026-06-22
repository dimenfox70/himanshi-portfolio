import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

let scriptPromise: Promise<void> | null = null;

function loadEmbedScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.instgrm) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src*="instagram.com/embed.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve());
      if (window.instgrm) resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    s.onload = () => resolve();
    document.body.appendChild(s);
  });
  return scriptPromise;
}

/** Renders a masonry grid of live Instagram posts via the official embed. */
export function InstagramEmbeds({ urls }: { urls: string[] }) {
  useEffect(() => {
    let active = true;
    loadEmbedScript().then(() => {
      if (active) window.instgrm?.Embeds.process();
    });
    return () => {
      active = false;
    };
  }, [urls.join("|")]);

  return (
    <div className="mt-12 gap-3 [column-fill:_balance] columns-1 sm:columns-2 md:columns-3 lg:columns-4">
      {urls.map((url) => (
        <div
          key={url}
          className="mb-3 overflow-hidden rounded-2xl border-hairline bg-white break-inside-avoid"
        >
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={url}
            data-instgrm-version="14"
            style={{ background: "#FFF", border: 0, margin: 0, width: "100%", minWidth: "100%" }}
          >
            <a href={url} target="_blank" rel="noopener noreferrer">
              View this post on Instagram
            </a>
          </blockquote>
        </div>
      ))}
    </div>
  );
}
