import { useEffect, useState } from "react";
import type { MediaAsset } from "../content/content";

interface MediaFrameProps {
  media: MediaAsset;
  /** Tailwind aspect-ratio utility, e.g. "aspect-[4/5]". */
  aspect?: string;
  className?: string;
}

/** True when the user prefers reduced motion — videos degrade to stills. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent): void => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Renders a section's media: an ambient muted looping video when one exists
 * (with the image as poster while it loads), or the still image alone.
 */
export default function MediaFrame({
  media,
  aspect = "aspect-[4/5]",
  className = "",
}: MediaFrameProps): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const showVideo = Boolean(media.video) && !prefersReducedMotion;

  return (
    <div className={`overflow-hidden rounded-sm bg-pine-deep ${aspect} ${className}`.trim()}>
      {showVideo && media.video ? (
        <video
          className="h-full w-full object-cover"
          src={media.video}
          poster={media.image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt}
        />
      ) : (
        <img
          className="h-full w-full object-cover"
          src={media.image}
          alt={media.alt}
          loading="lazy"
        />
      )}
    </div>
  );
}
