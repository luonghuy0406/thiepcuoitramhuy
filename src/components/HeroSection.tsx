"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/wedding-data";
import { useReveal } from "@/lib/useReveal";

interface HeroSectionProps {
  isOpeningTriggered?: boolean;
}

export default function HeroSection({ isOpeningTriggered = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);

  useReveal(sectionRef, isOpeningTriggered);

  // Vòm ảnh mở rộng dần trong lúc ảnh lùi lại: tiếp nối động tác hai cánh thiệp vừa mở
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const gap = (n: number) => `calc(${n}% * (1 - var(--k)))`;
      gsap.set(archRef.current, { "--k": 0, clipPath: `inset(${gap(16)} ${gap(17)} 0% ${gap(17)} round 250px 250px 0px 0px)`, autoAlpha: 0 });
      gsap.set(zoomRef.current, { scale: 1.22 });
      if (!isOpeningTriggered) return;
      gsap.to(archRef.current, { autoAlpha: 1, duration: 1.2, ease: "power1.out" });
      gsap.to(archRef.current, { "--k": 1, duration: 2.8, ease: "power3.inOut", clearProps: "clipPath" });
      gsap.to(zoomRef.current, { scale: 1, duration: 4.2, ease: "power2.out" });
    });
    return () => mm.revert();
  }, [isOpeningTriggered]);

  // Cuộn đi thì vòm ảnh lùi vào sâu, nhường chỗ cho tấm thiệp trồi lên
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        stageRef.current,
        { scale: 1, rotationX: 0, transformPerspective: 1100, transformOrigin: "50% 100%" },
        { scale: 0.82, rotationX: 10, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "35% top", end: "bottom top", scrub: 1 } }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative -mt-10 sm:-mt-14 flex flex-col items-center text-center z-10 h-[calc(100dvh-140px)] sm:h-[calc(100dvh-150px)] min-h-[500px]"
    >
      <h1 className="sr-only">
        Lễ Vu Quy của {weddingData.bride.shortName} và {weddingData.groom.shortName}
      </h1>

      <div className="w-full px-4 flex-shrink-0">
        <div data-r="write" data-d="0.3" className="w-full max-w-[420px] sm:max-w-[460px] mx-auto">
          <svg viewBox="0 0 500 82" aria-hidden="true" className="w-full h-auto overflow-visible select-none">
            <defs>
              <path id="wedding-invitation-curve" d="M 20,76 C 120,10 380,10 480,76" fill="none" />
            </defs>
            <text className="font-script fill-wedding-royalwine" style={{ fontSize: "66px" }}>
              <textPath href="#wedding-invitation-curve" startOffset="50%" textAnchor="middle">
                Wedding Invitation
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      <div ref={stageRef} className="w-full flex-1 min-h-0 relative mt-2">
        <div ref={archRef} className="relative w-full h-full rounded-t-[250px] overflow-hidden bg-wedding-softpink">
          <div ref={zoomRef} className="absolute inset-0">
            <div data-px="5" className="absolute inset-x-0 -inset-y-[6%]">
              <Image src="/assets/hero-couple.webp" alt="Ngọc Trâm và Lương Huy" fill priority sizes="500px" className="object-cover" />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#4a1f28]/85 via-[#4a1f28]/35 to-transparent pointer-events-none" />
          {/* đường viền mảnh chạy theo vòm */}
          <div className="absolute inset-2.5 bottom-0 rounded-t-[240px] border border-b-0 border-white/45 pointer-events-none" />

          <div className="absolute bottom-8 inset-x-5 text-white pointer-events-none">
            <p data-r="write" data-d="1.7" className="font-script whitespace-nowrap text-[min(8.8vw,45px)] leading-[1.15] [text-shadow:0_1px_14px_rgb(60_20_28/0.45)]">
              {weddingData.bride.shortName} &amp; {weddingData.groom.shortName}
            </p>
            <p data-r="up" data-d="2.9" className="font-serif-luxury text-base mt-1.5">
              {weddingData.event.dateDisplay}
            </p>
            <span data-r="up" data-d="3.5" className="scroll-cue" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
