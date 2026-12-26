import { useEffect, useRef, useState } from "react";

import type { InteractUpVideo } from "@/data/videos";

type VideoEmbedProps = {
  video: InteractUpVideo;
  compact?: boolean;
  className?: string;
};

export function VideoEmbed({ video, compact = false, className = "" }: VideoEmbedProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [showEmbed, setShowEmbed] = useState(false);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const permalink = `https://www.instagram.com/reel/${video.id}/`;

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        setShowEmbed(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={cardRef} className={`border border-midnight bg-midnight text-ivory ${className}`}>
      <div className={`relative mx-auto aspect-[9/16] max-h-[560px] w-full ${compact ? "max-w-60" : "max-w-[315px]"}`}>
        {loadedId !== video.id && <div aria-hidden="true" className="video-skeleton absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <span className={`font-headline font-medium leading-tight ${compact ? "text-xl" : "text-2xl"}`}>{video.title}</span>
        </div>}
        {showEmbed && (
          <iframe
            key={video.id}
            src={`https://www.instagram.com/reel/${video.id}/embed`}
            title={`${video.title} Instagram video`}
            allowFullScreen
            onLoad={() => setLoadedId(video.id)}
            className={`relative size-full border-0 transition-opacity ${loadedId === video.id ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      <div className="flex flex-col gap-3 border-t border-ivory/20 p-4">
        <p className="text-sm leading-6 text-ivory/85">{video.description}</p>
        <a
          href={permalink}
          target="_blank"
          rel="noreferrer"
          className="w-fit text-sm font-medium text-ivory underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
        >
          Watch on Instagram
        </a>
      </div>
    </article>
  );
}
