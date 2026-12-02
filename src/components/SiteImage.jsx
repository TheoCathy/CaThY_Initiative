import { useState } from "react";
import { resolveAssetUrl } from "../lib/resolveAsset";

/**
 * @param {string} name — canonical asset filename (e.g. home-hero-girl-coding.webp)
 * @param {React.ComponentType} Illustration — SVG fallback
 */
export default function SiteImage({
  name,
  alt,
  Illustration,
  className = "",
  width,
  height,
  lazy = true,
  illustrationProps = {},
}) {
  const src = resolveAssetUrl(name);
  const [useFallback, setUseFallback] = useState(!src);

  if (useFallback || !src) {
    const Ill = Illustration;
    return (
      <div className={className} style={{ width, height }}>
        {Ill ? (
          <Ill className="w-full h-full object-cover" {...illustrationProps} />
        ) : (
          <div
            className="w-full h-full bg-cathy-panel rounded-2xl"
            role="img"
            aria-label={alt}
          />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      className={className}
      onError={() => setUseFallback(true)}
    />
  );
}