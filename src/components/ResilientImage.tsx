import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { ImgHTMLAttributes } from "react";

type ResilientImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "src"> & {
  src: string;
};

export function ResilientImage({ src, alt = "", className, ...imageProps }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src.trim()) {
    return (
      <span
        className={`image-fallback ${className ?? ""}`}
        {...(alt ? { role: "img" as const, "aria-label": `${alt} (image unavailable)` } : { "aria-hidden": true })}
      >
        {alt ? <ImageOff aria-hidden="true" className="size-5 opacity-50" /> : null}
      </span>
    );
  }

  return (
    <img
      {...imageProps}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}