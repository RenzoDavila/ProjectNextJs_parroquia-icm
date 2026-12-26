"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

type ResilientImageProps = Pick<
  ImageProps,
  "src" | "alt" | "fill" | "sizes" | "className" | "priority" | "style"
> & {
  fill: true;
};

export default function ResilientImage({
  src,
  alt,
  fill,
  sizes,
  className,
  priority,
  style,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt}: imagen no disponible`}
        className="absolute inset-0 flex items-center justify-center bg-slate-200 text-slate-500"
      >
        <ImageOff aria-hidden="true" className="h-8 w-8" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={className}
      priority={priority}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}
