import { useEffect, useRef, useState } from "react";

import type { InteractUpVideo } from "@/data/videos";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

let instagramScript: Promise<boolean> | undefined;

function loadInstagramScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.instgrm?.Embeds) return Promise.resolve(true);
  if (instagramScript) return instagramScript;

  instagramScript = new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.instagram.com/embed.js"]');
    const script = existing ?? document.createElement("script");
    const finish = (success: boolean) => {
      window.clearTimeout(timeout);
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
      resolve(success);
    };
    const onLoad = () => finish(Boolean(window.instgrm?.Embeds));
    const onError = () => finish(false);
    const timeout = window.setTimeout(() => finish(false), 6000);
    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);
    if (!existing) {
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  });
  return instagramScript;
}

type VideoEmbedProps = {
  video: InteractUpVideo;
  compact?: boolean;
  className?: string;
};

export function VideoEmbed({ video, compact = false, className = "" }: VideoEmbedProps) {
  const cardRef = useRef<HTMLElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [renderedId, setRenderedId] = useState<string | null>(null);
  const permalink = `https://www.instagram.com/reel/${video.id}/`;

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = embedRef.current;
    if (!nearViewport || !host) return;
    let cancelled = false;
    let finished = false;
    let frame: HTMLIFrameElement | null = null;
    const ready = () => {
      if (cancelled || finished) return;
      finished = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      setRenderedId(video.id);
    };
    const observer = new MutationObserver(() => {
      const nextFrame = host.querySelector("iframe");
      if (nextFrame && nextFrame !== frame) {
        frame?.removeEventListener("load", ready);
        frame = nextFrame;
        frame.title = `${video.title} Instagram video`;
        frame.addEventListener("load", ready, { once: true });
      }
    });
    observer.observe(host, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => {
      if (finished || cancelled) return;
      finished = true;
      observer.disconnect();
      frame?.removeEventListener("load", ready);
      host.replaceChildren();
    }, 6000);

    // Instagram owns only this empty container, avoiding React DOM replacement conflicts.
    const blockquote = document.createElement("blockquote");
    blockquote.className = "instagram-media";
    blockquote.setAttribute("data-instgrm-permalink", permalink);
    blockquote.setAttribute("data-instgrm-version", "14");
    host.replaceChildren(blockquote);
    void loadInstagramScript().then((success) => {
      if (cancelled || finished || !success) return;
      try {
        window.instgrm?.Embeds.process();
      } catch {
        // The title card and fallback link remain available.
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      frame?.removeEventListener("load", ready);
      host.replaceChildren();
    };
  }, [nearViewport, permalink, video.id, video.title]);

  const rendered = renderedId === video.id;
  return (
    <article ref={cardRef} className={`reel-card border border-midnight bg-midnight text-ivory ${className}`}>
      <div className="relative">
        {!rendered && <div aria-hidden="true" className="video-skeleton relative flex min-h-[420px] flex-col items-center justify-center gap-5 p-6 text-center">
          <span className={`font-headline font-medium leading-tight ${compact ? "text-xl" : "text-2xl"}`}>{video.title}</span>
        </div>}
        <div ref={embedRef} aria-hidden={!rendered} className={rendered ? "reel-embed" : "reel-embed reel-embed-pending"} />
      </div>
      <div className="flex flex-col gap-3 border-t border-ivory/20 p-4">
        <p className="text-sm leading-6 text-ivory/85">{video.description}</p>
        <a href={permalink} target="_blank" rel="noreferrer" className="w-fit text-sm font-medium text-ivory underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
          Watch on Instagram
        </a>
      </div>
    </article>
  );
}
