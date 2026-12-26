import type { SanityImage } from "./types";

const WIDTHS = [480, 768, 1200, 1600];

const addParams = (url: string, width: number, quality: number): string => {
  const base = url.includes("?") ? `${url}&` : `${url}?`;
  return `${base}w=${width}&q=${quality}&auto=format&fit=max`;
};

export const imageSources = (
  image: SanityImage | undefined,
  fallback = "/images/placeholders/rooms.svg",
): { src: string; srcset?: string; fallback: boolean } => {
  const url = image?.asset?.url;
  if (!url) return { src: fallback, fallback: true };
  return {
    src: addParams(url, 1200, 75),
    srcset: WIDTHS.map((width) => `${addParams(url, width, 75)} ${width}w`).join(", "),
    fallback: false,
  };
};

export const imageDimensions = (
  image: SanityImage | undefined,
): { width?: number; height?: number } => {
  const dimensions = image?.asset?.metadata?.dimensions;
  return dimensions ? { width: dimensions.width, height: dimensions.height } : {};
};
