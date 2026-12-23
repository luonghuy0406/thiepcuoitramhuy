"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";

export default function ThankYouSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrance timeline triggered by scroll
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });
        tl.from(heartRef.current, { scale: 0, autoAlpha: 0, duration: 0.7, ease: "back.out(2)", clearProps: "transform,opacity" });
        tl.from(headingRef.current, { y: 20, autoAlpha: 0, duration: 0.7, clearProps: "transform,opacity" }, "-=0.4");
        tl.from(dividerRef.current, { scaleX: 0, autoAlpha: 0, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity" }, "-=0.3");
        tl.from(messageRef.current, { y: 15, autoAlpha: 0, duration: 0.8, clearProps: "transform,opacity" }, "-=0.3");
        tl.from(signatureRef.current, { y: 10, autoAlpha: 0, duration: 0.9, clearProps: "transform,opacity" }, "-=0.4");
        // After entrance, gentle infinite pulse on heart
        tl.add(() => {
          gsap.to(heartRef.current, { scale: 1.12, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      });
      return () => mm.revert();
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="thank-you-section"
      className="min-h-[calc(100dvh-190px)] sm:min-h-[calc(100dvh-210px)] w-full flex flex-col justify-between items-center text-center px-4 pt-4 pb-0 snap-start relative z-10 select-none overflow-hidden"
    >
      {/* Top Section Divider */}
      <SectionDivider variant={1} className="my-1 sm:my-2" />

      <div className="relative w-full max-w-[440px] mx-auto px-4 flex flex-col items-center my-auto py-4">
        {/* Silk Heart Icon */}
        <div className="flex justify-center mb-2">
          <div ref={heartRef} className="w-8 h-8 relative">
            <Image
              src="/assets/hoatiet/tim.png"
              alt="Heart"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Heading */}
        <h3 ref={headingRef} className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-wide text-wedding-burgundy">
          Lời Cảm Ơn
        </h3>

        {/* Divider flourish */}
        <div ref={dividerRef} className="w-16 h-[1px] bg-wedding-burgundy/25 mx-auto my-3" />

        {/* Message */}
        <p ref={messageRef} className="font-sans text-xs sm:text-[13px] text-wedding-ink leading-relaxed max-w-xs mx-auto font-normal px-2">
          Ngày vui của chúng mình sẽ trọn vẹn hơn khi có gia đình và những người thân yêu cùng hiện diện.
          <br/>
          Cảm ơn gia đình và mọi người đã luôn yêu thương, đồng hành và dành cho chúng mình những lời chúc tốt đẹp. Sự hiện diện của mọi người trong ngày đặc biệt này sẽ là niềm vui và kỷ niệm quý giá đối với chúng mình.
          <br/>
          Hẹn gặp mọi người trong ngày vui của chúng mình nhé!
        </p>

        {/* Couple Cursive Signature */}
        <div ref={signatureRef} className="pt-4 sm:pt-5 pb-2">
          <p className="font-serif-luxury italic text-xs text-wedding-burgundy/80 mb-1">
            With Love,
          </p>
          <div className="font-calligraphy text-3xl sm:text-4xl text-wedding-burgundy drop-shadow-2xs">
            {weddingData.bride.shortName} &amp; {weddingData.groom.shortName}
          </div>
        </div>
      </div>

      {/* Empty bottom spacer to allow layout-end-flourish to meet section seamlessly */}
      <div className="h-2 flex-shrink-0" />
    </section>
  );
}
