"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";
import { useReveal } from "@/lib/useReveal";

export default function ThankYouSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} id="thank-you-section" className="w-full text-center px-6 pt-12 relative z-10">
      <SectionDivider variant={1} className="mb-8" />

      <div className="max-w-[400px] mx-auto">
        <div data-r="pop" className="relative w-14 h-14 mx-auto mb-3">
          <Image src="/assets/hoatiet/tim.webp" alt="" fill sizes="56px" className="heart-beat object-contain" />
        </div>
        <h2 data-r="up" className="font-serif-luxury text-[28px] font-semibold text-wedding-royalwine">
          Lời Cảm Ơn
        </h2>
        <div className="text-base text-wedding-text leading-[1.75] mt-4 space-y-3 [text-wrap:pretty]">
          <p data-r="up">Ngày vui của chúng mình sẽ trọn vẹn hơn khi có gia đình và những người thân yêu cùng hiện diện.</p>
          <p data-r="up">
            Cảm ơn gia đình và mọi người đã luôn yêu thương, đồng hành và dành cho chúng mình những lời chúc tốt đẹp. Sự hiện
            diện của mọi người trong ngày đặc biệt này sẽ là niềm vui và kỷ niệm quý giá đối với chúng mình.
          </p>
          <p data-r="up">Hẹn gặp mọi người trong ngày vui của chúng mình nhé!</p>
        </div>

        <p data-r="up" className="font-serif-luxury italic text-base text-wedding-subtext mt-8">With Love,</p>
        <p data-r="write" data-d="0.4" className="font-script text-[min(9vw,44px)] leading-tight text-wedding-royalwine whitespace-nowrap">
          {weddingData.bride.shortName} &amp; {weddingData.groom.shortName}
        </p>
      </div>
    </section>
  );
}
