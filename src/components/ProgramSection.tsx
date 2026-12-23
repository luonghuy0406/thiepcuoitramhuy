"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/wedding-data";

export default function ProgramSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scheduleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Header reveal
        if (headerRef.current) {
          gsap.from(headerRef.current.children, {
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 88%",
              once: true,
            },
            y: 25,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          });
        }

        // 2. Schedule list card & items reveal with stagger
        if (scheduleRef.current) {
          gsap.from(scheduleRef.current, {
            scrollTrigger: {
              trigger: scheduleRef.current,
              start: "top 88%",
              once: true,
            },
            y: 20,
            scale: 0.98,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });

          const items = scheduleRef.current.querySelectorAll(".schedule-item");
          gsap.from(items, {
            scrollTrigger: {
              trigger: scheduleRef.current,
              start: "top 85%",
              once: true,
            },
            x: -15,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });
        }
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="program-section" className="py-14 px-4 text-center">
      {/* Header */}
      <div ref={headerRef} className="mb-8">
        <div className="flex items-center justify-center gap-2.5 mb-1.5 text-wedding-burgundy">
          <span className="h-[0.5px] w-6 sm:w-8 bg-wedding-burgundy/25" />
          <span className="font-serif-luxury text-sm font-medium">
            Chương Trình Tiệc Cưới
          </span>
          <span className="h-[0.5px] w-6 sm:w-8 bg-wedding-burgundy/25" />
        </div>
        <h3 className="text-4xl sm:text-5xl font-script text-wedding-burgundy mt-1 mb-2">
          Wedding Schedule
        </h3>
        <p className="text-xs text-wedding-subtext font-light max-w-xs mx-auto">
          Thời gian diễn ra các khoảnh khắc đáng nhớ trong ngày trọng đại
        </p>
      </div>

      <div className="max-w-[460px] mx-auto">
        {/* Schedule List Card */}
        <div
          ref={scheduleRef}
          className="rounded-3xl shadow-lg border border-wedding-softpink/50 overflow-hidden text-left motion-safe:transition-shadow duration-300 hover:shadow-xl"
          style={{
            backgroundImage: "url('/assets/program-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-white/95 p-6 sm:p-7 rounded-3xl divide-y divide-wedding-softpink/30">
          {weddingData.programSchedule.map((prog, idx) => (
            <div
              key={idx}
              className={`schedule-item flex items-baseline gap-4 sm:gap-5 ${
                idx === 0 ? "pb-4" : idx === weddingData.programSchedule.length - 1 ? "pt-4" : "py-4"
              } motion-safe:transition-colors duration-200 hover:bg-wedding-bg/60 rounded-xl px-2`}
            >
              {/* Time Column */}
              <div className="flex-shrink-0 w-14 sm:w-16">
                <span className="font-serif-luxury font-bold text-base sm:text-lg text-wedding-burgundy tracking-wide">
                  {prog.time}
                </span>
              </div>

              {/* Activity Details Column */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-serif-luxury font-bold text-wedding-ink leading-snug">
                  {prog.title}
                </h4>
                <p className="text-xs text-wedding-subtext font-light mt-0.5 leading-relaxed">
                  {prog.description}
                </p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
