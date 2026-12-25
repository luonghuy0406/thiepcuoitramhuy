"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Navigation } from "lucide-react";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";
import { useReveal } from "@/lib/useReveal";
import { useGuestName } from "@/lib/guest";

const CORNERS = [
  "-top-2 -left-2",
  "-top-2 -right-2 scale-x-[-1]",
  "-bottom-2 -left-2 scale-y-[-1]",
  "-bottom-2 -right-2 rotate-180",
];

const bare = (name: string) => name.replace(/^(Ông|Bà)[:.]?\s*/i, "").trim();

export default function FormalInvitationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const guest = useGuestName();
  useReveal(sectionRef);

  const { bride, groom, event } = weddingData;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`;

  return (
    <section ref={sectionRef} id="formal-invitation-section" className="w-full px-4 pt-8 pb-4 relative z-10 text-center">
      <SectionDivider variant={1} className="mb-7" />

      <div className="card relative w-full max-w-[460px] mx-auto px-4 sm:px-8 pt-11 pb-6">
        {CORNERS.map((pos, i) => (
          <div key={pos} className={`absolute w-[72px] h-[72px] pointer-events-none ${pos}`}>
            <div data-r="pop" data-d={0.1 * i} className="relative w-full h-full">
              <Image src="/assets/hoatiet/hoatiet_goc.webp" alt="" fill sizes="72px" className="object-contain" />
            </div>
          </div>
        ))}

        <div data-r="up">
          <p className="font-serif-luxury text-[15px] text-wedding-subtext">Trân trọng kính mời</p>
          <p className="font-serif-luxury font-semibold text-2xl text-wedding-royalwine mt-1 [text-wrap:balance] [overflow-wrap:anywhere]">
            {guest || "Quý khách"}
          </p>
          <p className="font-serif-luxury text-[15px] text-wedding-subtext mt-1">đến chung vui cùng gia đình chúng tôi</p>
        </div>

        <div data-r="up" className="grid grid-cols-[auto_1px_auto] justify-center gap-[min(3.8vw,24px)] -mx-2.5 sm:mx-0 my-7 text-[clamp(12px,3.4vw,15px)] tracking-[-0.01em] whitespace-nowrap leading-relaxed text-wedding-text">
          {([["Nhà Gái", bride], ["Nhà Trai", groom]] as const).map(([label, p], i) => (
            <React.Fragment key={label}>
              {i === 1 && <span className="bg-wedding-softpink" />}
              {/* hai khối cách đều vạch giữa, chữ canh trái: Ông/Bà một cột, họ tên một cột */}
              <div className="family text-left">
                <h3 className="font-serif-luxury font-semibold text-[17px] text-wedding-burgundy mb-1.5">{label}</h3>
                <p className="grid grid-cols-[auto_auto] justify-start gap-x-[0.4em] gap-y-0.5">
                  <span className="text-wedding-subtext">Ông</span>
                  <span>{bare(p.fatherName)}</span>
                  <span className="text-wedding-subtext">Bà</span>
                  <span>{bare(p.motherName)}</span>
                </p>
              </div>
            </React.Fragment>
          ))}
        </div>

        <h2 className="font-script text-wedding-royalwine text-[52px] sm:text-[58px] leading-[1.15] select-none">
          <span data-r="write" className="block">{bride.shortName}</span>
          <span data-r="pop" data-d="0.9" className="block text-3xl text-wedding-rose my-0.5">&amp;</span>
          <span data-r="write" data-d="1.1" className="block">{groom.shortName}</span>
        </h2>

        {/* Ngày giờ, trình bày như thiệp in */}
        <div data-r="up" className="mt-8 text-wedding-royalwine">
          <p className="font-serif-luxury text-[15px] text-wedding-subtext">Tiệc mừng tổ chức vào lúc</p>
          <p className="font-serif-luxury font-semibold text-2xl lining-nums mt-1">{event.time}</p>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 my-2 font-serif-luxury">
            <span className="border-y border-wedding-softpink py-2 text-base">{event.dayOfWeek}</span>
            <span className="text-[64px] leading-none font-semibold lining-nums">{event.day}</span>
            <span className="border-y border-wedding-softpink py-2 text-base lining-nums">Tháng {event.month}</span>
          </div>
          <p className="font-serif-luxury text-xl lining-nums">Năm {event.year}</p>
          <p className="font-serif-luxury italic text-[15px] text-wedding-subtext mt-1.5 lining-nums">({event.lunarDateDisplay})</p>
        </div>

        <div data-r="up" className="mt-8">
          <p className="font-serif-luxury text-[15px] text-wedding-subtext">Tại</p>
          <h3 className="font-serif-luxury font-semibold text-lg text-wedding-royalwine leading-snug lining-nums [text-wrap:balance]">{event.venueName}</h3>
          <p className="text-[15px] text-wedding-text mt-1">{event.venueAddress}</p>
        </div>

        <div data-r="photo" className="relative mt-5 h-48 rounded-3xl overflow-hidden border border-wedding-softpink">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(event.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full border-0 pointer-events-none [filter:sepia(0.35)_saturate(0.75)_hue-rotate(-14deg)]"
            loading="lazy"
            tabIndex={-1}
            title="Bản đồ địa điểm tiệc cưới"
          />
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0" aria-hidden="true" tabIndex={-1} />
        </div>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-4 w-full">
          <Navigation className="w-4 h-4" />
          Xem chỉ đường
        </a>
      </div>
    </section>
  );
}
