"use client";

import Image from "next/image";
import { getImage, type ImageEntry } from "@/lib/images";

type ThemedImageProps = {
  entry: ImageEntry;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Renders next/image for a given ImageEntry, resolving to the correct src
 * for the current theme. Phase 3.7 wires the real theme context; for now
 * it always renders the light src (or static src for single-src entries).
 */
export function ThemedImage({
  entry,
  className,
  priority,
  sizes,
}: ThemedImageProps) {
  const resolved = getImage(entry, "light");
  return (
    <Image
      src={resolved.src}
      alt={resolved.alt}
      width={resolved.width}
      height={resolved.height}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
