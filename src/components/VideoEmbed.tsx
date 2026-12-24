import { useState } from "react";
import { Play } from "lucide-react";

import type { InteractUpVideo } from "@/data/videos";

type VideoEmbedProps = {
  video: InteractUpVideo;
  compact?: boolean;
  className?: string;
};

export function VideoEmbed({ video, compact = false, className = "" }: VideoEmbedProps) {
  const [showEmbed, setShowEmbed] = useState(false);
  const permalink = `https://www.instagram.com/reel/${video.id}/`;

  return (
    <article className={`border border-midnight bg-midnight text-primary-foreground ${className}`}>
      <div className={`mx-auto aspect-[9/16] max-h-[560px] w-full ${compact ? "max-w-60" : "max-w-[315px]"}`}>
        {showEmbed ? (
          <iframe
            src={`https://www.instagram.com/reel/${video.id}/embed`}
            title={`${video.title} Instagram video`}
            loading="lazy"
            allowFullScreen
            className="size-full border-0"
          />
        ) : (
          <button
            type="button"
            aria-label={`Play ${video.title}`}
            onClick={() => setShowEmbed(true)}
            className="group flex size-full flex-col items-center justify-center gap-5 p-6 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="grid size-14 place-items-center rounded-full border border-gold text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
              <Play aria-hidden="true" className="ml-1 size-6 fill-current" />
            </span>
            <span className={`font-headline font-medium leading-tight ${compact ? "text-xl" : "text-2xl"}`}>{video.title}</span>
            <span className="font-mono text-[10px] uppercase tracking-wide text-primary-foreground/65">Click to play</span>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3 border-t border-primary-foreground/20 p-4">
        <p className="text-sm leading-6 text-primary-foreground/75">{video.description}</p>
        <a
          href={permalink}
          target="_blank"
          rel="noreferrer"
          className="w-fit text-sm font-medium text-primary-foreground underline decoration-gold decoration-2 underline-offset-4"
        >
          Watch on Instagram
        </a>
      </div>
    </article>
  );
}
