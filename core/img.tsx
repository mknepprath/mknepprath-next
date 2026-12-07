import NextImage, { type ImageProps } from "next/image";
import React from "react";

/**
 * next/image, with the optimizer skipped for images that come from a feed.
 *
 * Vercel bills image optimization per transformation, and the feeds are a
 * long tail: every new film, book, shot or toot is a source image the CDN has
 * never seen. They're also already sized by whoever serves them — Letterboxd
 * posters arrive at 600×900, Dribbble and Bluesky hand back thumbnails — so
 * the transformation buys close to nothing and the quota runs out, at which
 * point /_next/image answers 402 and the picture is simply missing.
 *
 * Local files under /assets still go through the optimizer: those are a fixed
 * set, they get resized and re-encoded once, and they stay cached.
 *
 * Pass `unoptimized` explicitly to override either way.
 */
const isRemote = (src: ImageProps["src"]) =>
  typeof src === "string" && /^https?:\/\//i.test(src);

export default function Img({
  unoptimized,
  ...props
}: ImageProps): React.JSX.Element {
  return (
    <NextImage {...props} unoptimized={unoptimized ?? isRemote(props.src)} />
  );
}
