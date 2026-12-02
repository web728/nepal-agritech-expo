import type { StaticImageData } from "next/image";

export type GalleryPhoto = {
  src: StaticImageData | string;
  alt: string;
  caption?: string;
  position?: string;
};

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" ? value as Record<string, unknown> : undefined;
}
function isSource(value: unknown): value is GalleryPhoto["src"] {
  const item = record(value);
  return typeof value === "string" ? value.length > 0 : !!item && typeof item.src === "string" && typeof item.width === "number" && typeof item.height === "number";
}

// Adapt the existing gallery data in one place, without changing its order.
export function normalizeGallery(items: readonly unknown[]): GalleryPhoto[] {
  return items.map((value, index) => {
    const item = record(value);
    const nested = record(item?.image);
    const src = item?.src ?? nested?.src ?? item?.image;
    const alt = item?.alt ?? nested?.alt;
    if (!isSource(src) || typeof alt !== "string" || !alt.trim()) {
      throw new Error(`Gallery item ${index + 1}: expected an image source and descriptive alt text. Check gallery-data.ts against content/gallery.ts.`);
    }
    // A nested static import must retain its dimensions and blur data.
    const original = item?.src ?? (isSource(item?.image) ? item?.image : src);
    const caption = item?.caption ?? nested?.caption;
    const position = item?.position ?? nested?.position;
    return { src: isSource(original) ? original : src, alt,
      caption: typeof caption === "string" ? caption : undefined,
      position: typeof position === "string" ? position : undefined };
  });
}
