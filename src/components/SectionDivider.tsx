"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useReveal } from "@/lib/useReveal";

interface SectionDividerProps {
  variant?: 1 | 2;
  className?: string;
}

/** Dải hoa văn có nơ: vẽ dần ra hai bên từ chiếc nơ ở giữa */
export default function SectionDivider({ variant = 1, className = "" }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  const [src, ratio] =
    variant === 1
      ? ["/assets/hoatiet/hoathiet_ngan.webp", "aspect-[1178/212]"]
      : ["/assets/hoatiet/hoatiet_ngan1.webp", "aspect-[1294/193]"];

  return (
    <div ref={ref} aria-hidden="true" className={twMerge("w-full max-w-[500px] mx-auto pointer-events-none select-none", className)}>
      <div data-r="draw" className={`relative w-full ${ratio}`}>
        <Image src={src} alt="" fill sizes="500px" className="object-contain" />
      </div>
    </div>
  );
}
