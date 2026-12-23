"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/wedding-data";

interface HeroSectionProps {
  isOpeningTriggered?: boolean;
}

export default function HeroSection({ isOpeningTriggered = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLDivElement>(null);
  const dateLineLeftRef = useRef<HTMLSpanElement>(null);
  const dateLineRightRef = useRef<HTMLSpanElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);
  const photoImageRef = useRef<HTMLDivElement>(null);

  const hasAnimatedRef = useRef(false);

  // Initial hidden state if envelope is not yet opened
  useEffect(() => {
    if (!isOpeningTriggered && !hasAnimatedRef.current) {
      if (titleRef.current) gsap.set(titleRef.current, { opacity: 0, y: 28 });
      if (namesRef.current) gsap.set(namesRef.current, { opacity: 0, y: 15 });
      if (dateRef.current) gsap.set(dateRef.current, { opacity: 0 });
      if (photoContainerRef.current) gsap.set(photoContainerRef.current, { opacity: 0, y: 35 });
    }
  }, [isOpeningTriggered]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!isOpeningTriggered || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        // 1. "Wedding Invitation": Bloom rise — use y + autoAlpha only (no filter: blur — avoids per-frame repaint)
        if (titleRef.current) {
          tl.fromTo(
            titleRef.current,
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 1.2, clearProps: "transform,opacity,visibility" }
          );
        }

        // 2. Wedding Portrait Card: Rises and settles into view
        if (photoContainerRef.current) {
          tl.fromTo(
            photoContainerRef.current,
            { autoAlpha: 0, y: 32, scale: 0.96 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.4, clearProps: "transform,opacity,visibility" },
            "-=0.8"
          );
        }

        // 3. Couple Names inside Photo: Floating Bloom
        if (namesRef.current) {
          tl.fromTo(
            namesRef.current,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 1.1, clearProps: "transform,opacity,visibility" },
            "-=0.7"
          );
        }

        // 4. Date Display inside Photo
        if (dateRef.current) {
          tl.fromTo(
            dateRef.current,
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.9, clearProps: "transform,opacity,visibility" },
            "-=0.7"
          );
        }

        if (dateLineLeftRef.current && dateLineRightRef.current) {
          tl.fromTo(
            [dateLineLeftRef.current, dateLineRightRef.current],
            { scaleX: 0, autoAlpha: 0 },
            { scaleX: 1, autoAlpha: 1, duration: 0.9, clearProps: "transform,opacity,visibility" },
            "<"
          );
        }
      });

      // Parallax scroll on photo — runs regardless of reduced-motion (scrub is not vestibular-triggering)
      if (photoImageRef.current) {
        gsap.to(photoImageRef.current, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: photoContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isOpeningTriggered]);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative -mt-10 sm:-mt-14 pb-0 flex flex-col justify-between items-center text-center overflow-visible z-10 h-[calc(100dvh-140px)] sm:h-[calc(100dvh-150px)] min-h-[500px] snap-start"
    >
      {/* 1. Header title: Large romantic script "Wedding Invitation" curved gracefully along the top crest */}
      <div className="w-full px-4 flex flex-col items-center flex-shrink-0">
        <div
          ref={titleRef}
          className="w-full max-w-[420px] sm:max-w-[460px] mx-auto flex flex-col items-center"
        >
          <svg
            viewBox="0 0 500 82"
            aria-hidden="true"
            className="w-full h-auto overflow-visible select-none drop-shadow-2xs"
          >
            <defs>
              <path
                id="wedding-invitation-curve"
                d="M 20,76 C 120,10 380,10 480,76"
                fill="none"
              />
            </defs>
            <text
              fill="#812927"
              className="font-script"
              style={{
                fontFamily: "'Great Vibes', 'Alex Brush', cursive",
                fontSize: "65px",
              }}
            >
              <textPath
                href="#wedding-invitation-curve"
                startOffset="50%"
                textAnchor="middle"
              >
                Wedding Invitation
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* 2. Hero Wedding Portrait - Tràn viền trái phải, sát viền dưới, bo vòm 250px ở trên */}
      <div className="w-full flex-1 min-h-0 relative mt-1.5 sm:mt-2">
        <div
          ref={photoContainerRef}
          className="relative w-full h-full rounded-t-[250px] rounded-b-none overflow-hidden shadow-md bg-wedding-bg"
        >
          <div ref={photoImageRef} className="relative w-full h-[115%] top-[6%]">
            <Image
              src="/assets/hero-couple.jpg"
              alt="Ngọc Trâm & Lương Huy"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Bottom vignette / shade to ground the photo and provide text contrast */}
          <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none z-10" />

          {/* Tên cô dâu chú rể và Ngày nằm bên trong ảnh (thẳng, không cong chữ, nâng cao vừa tầm nhìn) */}
          <div className="absolute bottom-9 sm:bottom-12 inset-x-4 flex flex-col items-center text-center pointer-events-none z-20 space-y-1">
            {/* Couple Names - Sang trọng, thanh lịch */}
            <div
              ref={namesRef}
              className="flex items-center justify-center gap-2.5 text-lg sm:text-xl md:text-2xl text-white font-serif-luxury font-semibold drop-shadow-md select-none"
            >
              <span>{weddingData.bride.shortName}</span>
              <span className="text-wedding-blush font-serif font-light text-base sm:text-lg italic">&amp;</span>
              <span>{weddingData.groom.shortName}</span>
            </div>

            {/* Date Display */}
            <div ref={dateRef} className="flex items-center justify-center gap-2.5 sm:gap-3 mt-0.5">
              <span className="text-xs sm:text-sm text-white/95 font-serif-luxury drop-shadow-sm">
                {weddingData.event.dateDisplay}
              </span>
            </div>

            {/* Subtle Scroll Cue */}
            <div className="pt-2 opacity-80 motion-safe:animate-pulse">
              <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" className="stroke-white/80">
                <path d="M1 1L9 8L17 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
