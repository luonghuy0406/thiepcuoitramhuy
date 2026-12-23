"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation, MapPin } from "lucide-react";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";

export default function FormalInvitationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLDivElement>(null);
  const parentsRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);
  const venueRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [guestName, setGuestName] = useState<string>("");

  useEffect(() => {
    const readParam = () => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const raw =
        params.get("name") ||
        params.get("to") ||
        params.get("guest") ||
        params.get("ten") ||
        params.get("u") ||
        "";
      if (raw && raw.trim()) {
        setGuestName(raw.replace(/\+/g, " ").trim());
      } else {
        setGuestName("");
      }
    };

    readParam();
    window.addEventListener("popstate", readParam);
    return () => window.removeEventListener("popstate", readParam);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Corner flourishes burst in
        gsap.from(".corner-flourish", {
          scrollTrigger: { trigger: contentRef.current, start: "top 90%", once: true },
          scale: 0,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "back.out(2)",
          clearProps: "transform,opacity",
        });
        // Main staggered timeline
        const tl = gsap.timeline({
          scrollTrigger: { trigger: contentRef.current, start: "top 85%", once: true },
          defaults: { ease: "power3.out", clearProps: "transform,opacity" },
        });
        tl.from(greetingRef.current, { y: 20, autoAlpha: 0, duration: 0.7 });
        tl.from(parentsRef.current, { y: 16, autoAlpha: 0, duration: 0.65 }, "-=0.4");
        if (namesRef.current?.children) {
          tl.from(namesRef.current.children, { y: 25, autoAlpha: 0, stagger: 0.15, duration: 0.8, ease: "back.out(1.7)" }, "-=0.3");
        }
        tl.from(timeRef.current, { y: 14, autoAlpha: 0, duration: 0.65 }, "-=0.3");
        tl.from(venueRef.current, { y: 12, autoAlpha: 0, duration: 0.6 }, "-=0.3");
        tl.from(mapRef.current, { y: 16, scale: 0.97, autoAlpha: 0, duration: 0.8 }, "-=0.25");
      });
      return () => mm.revert();
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    weddingData.event.mapQuery
  )}`;

  // Format parent name with dot (Ông. / Bà.)
  const formatParent = (name: string, prefix: "Ông" | "Bà") => {
    const clean = name.replace(/^(Ông|Bà)[:.]?\s*/i, "").trim();
    return `${prefix}. ${clean}`;
  };

  // Guest name display in header: default to "QUÝ KHÁCH" if empty
  const cleanName = guestName.trim();
  const guestDisplayName = cleanName ? cleanName.toUpperCase() : "QUÝ KHÁCH";

  return (
    <section
      ref={sectionRef}
      id="formal-invitation-section"
      className="min-h-[100dvh] w-full flex flex-col justify-center items-center px-3.5 sm:px-4 py-3 sm:py-5 snap-start relative z-10 text-center"
    >
      {/* 1. Hoạ tiết ngăn cách trải dài sát viền trái phải */}
      <SectionDivider variant={1} className="w-full mb-3 sm:mb-4 px-0 flex-shrink-0" />

      {/* 2. Khung thiệp Formal Invitation tràn đều, cân đối không gian màn hình dọc */}
      <div
        ref={contentRef}
        className="relative w-full max-w-[460px] mx-auto rounded-2xl p-5 sm:p-7 py-6 sm:py-8 text-center"
      >
        {/* 4 Baroque Corner Flourishes (hoatiet_goc.png) */}
        <div className="corner-flourish absolute -top-1.5 -left-1.5 w-8 h-8 sm:w-10 sm:h-10 pointer-events-none opacity-60">
          <Image
            src="/assets/hoatiet/hoatiet_goc.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="corner-flourish absolute -top-1.5 -right-1.5 w-8 h-8 sm:w-10 sm:h-10 pointer-events-none opacity-60 scale-x-[-1]">
          <Image
            src="/assets/hoatiet/hoatiet_goc.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="corner-flourish absolute -bottom-1.5 -left-1.5 w-8 h-8 sm:w-10 sm:h-10 pointer-events-none opacity-60 scale-y-[-1]">
          <Image
            src="/assets/hoatiet/hoatiet_goc.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="corner-flourish absolute -bottom-1.5 -right-1.5 w-8 h-8 sm:w-10 sm:h-10 pointer-events-none opacity-60 rotate-180">
          <Image
            src="/assets/hoatiet/hoatiet_goc.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Delicate inner hairline frame */}
        <div className="absolute inset-1.5 sm:inset-2 border border-wedding-burgundy/15 rounded-xl pointer-events-none" />

        <div className="relative z-10">
          {/* 1. TOP HEADING: Trân trọng kính mời [Tên / Quý Khách] */}
          <div ref={greetingRef} className="text-center pt-1 mb-4 sm:mb-5">
            <h3 className="font-serif-luxury font-medium text-xs sm:text-sm text-wedding-burgundy tracking-wide leading-relaxed max-w-sm mx-auto">
              Trân trọng kính mời <span className="font-bold text-wedding-royalwine">{guestDisplayName}</span>
              <br />
              đến chung vui cùng gia đình chúng tôi
            </h3>
          </div>

          {/* 2. NHÀ GÁI & NHÀ TRAI VỚI VẠCH NGĂN ĐỨNG Ở GIỮA */}
          <div ref={parentsRef} className="flex items-center justify-center my-4 sm:my-5 max-w-sm mx-auto">
            {/* Nhà Gái (Bên trái - lên trước) */}
            <div className="flex-1 text-center pr-3 sm:pr-4">
              <h4 className="font-serif-luxury font-semibold text-xs sm:text-[13px] text-wedding-burgundy mb-1">
                Nhà Gái
              </h4>
              <p className="font-sans text-xs sm:text-[13px] text-wedding-text leading-relaxed font-normal">
                {formatParent(weddingData.bride.fatherName, "Ông")}
              </p>
              <p className="font-sans text-xs sm:text-[13px] text-wedding-text leading-relaxed font-normal">
                {formatParent(weddingData.bride.motherName, "Bà")}
              </p>
            </div>

            {/* Vạch ngăn đứng */}
            <div className="w-[1px] h-12 sm:h-14 bg-wedding-burgundy/25 flex-shrink-0" />

            {/* Nhà Trai (Bên phải) */}
            <div className="flex-1 text-center pl-3 sm:pr-4">
              <h4 className="font-serif-luxury font-semibold text-xs sm:text-[13px] text-wedding-burgundy mb-1">
                Nhà Trai
              </h4>
              <p className="font-sans text-xs sm:text-[13px] text-wedding-text leading-relaxed font-normal">
                {formatParent(weddingData.groom.fatherName, "Ông")}
              </p>
              <p className="font-sans text-xs sm:text-[13px] text-wedding-text leading-relaxed font-normal">
                {formatParent(weddingData.groom.motherName, "Bà")}
              </p>
            </div>
          </div>

          {/* 3. TÊN CÔ DÂU CHÚ RỂ - Cursive Calligraphy, chỉ hiển thị tên (Cô dâu trước) */}
          <div ref={namesRef} className="my-4 sm:my-5 text-center space-y-1 sm:space-y-1.5 select-none">
            <h2 className="font-calligraphy text-3xl sm:text-4xl text-wedding-burgundy font-normal tracking-wide drop-shadow-2xs leading-tight">
              {weddingData.bride.shortName}
            </h2>
            <div className="font-serif text-lg sm:text-xl text-wedding-burgundy/70 italic my-0.5 leading-none">
              &amp;
            </div>
            <h2 className="font-calligraphy text-3xl sm:text-4xl text-wedding-burgundy font-normal tracking-wide drop-shadow-2xs leading-tight">
              {weddingData.groom.shortName}
            </h2>
          </div>

          {/* 4. BỮA TIỆC CHUNG VUI & THỜI GIAN */}
          <div ref={timeRef} className="text-center my-4 sm:my-5 space-y-2">
            <h3 className="font-serif-luxury font-semibold text-xs sm:text-[13px] text-wedding-burgundy">
              Tiệc mừng tổ chức vào lúc
            </h3>
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 py-2 px-5 sm:px-6 rounded-full bg-white/50 border border-wedding-softpink/40 text-wedding-burgundy shadow-2xs">
              <span className="font-serif font-bold text-sm sm:text-base">
                {weddingData.event.time}
              </span>
              <span className="text-wedding-burgundy/30 font-light">|</span>
              <span className="font-serif font-medium text-sm sm:text-base">
                {weddingData.event.dayOfWeek}
              </span>
              <span className="text-wedding-burgundy/30 font-light">|</span>
              <span className="font-serif font-bold text-sm sm:text-base">
                {weddingData.event.dateDisplay}
              </span>
            </div>
            {/* Ngày âm lịch */}
            <p className="font-serif-luxury italic text-xs sm:text-[13px] text-wedding-burgundy/80 text-center tracking-wide pt-1">
              ({weddingData.event.lunarDateDisplay || "Tức ngày 17 tháng 11 năm Bính Ngọ"})
            </p>
          </div>

          {/* 5. ĐỊA ĐIỂM TỔ CHỨC */}
          <div ref={venueRef} className="text-center space-y-1 mb-4 sm:mb-5">
            <h4 className="font-serif-luxury font-bold text-xs sm:text-sm text-wedding-burgundy">
              Tại {weddingData.event.venueName}
            </h4>
            <p className="font-sans text-xs sm:text-[13px] text-wedding-text font-normal max-w-sm mx-auto leading-relaxed">
              {weddingData.event.venueAddress}
            </p>
          </div>

          {/* 6. BẢN ĐỒ GOOGLE MAPS TƯƠNG TÁC RỘNG RÃI & NÚT XEM CHỈ ĐƯỜNG */}
          <div ref={mapRef} className="w-full mt-3 space-y-2.5">
            {/* Live Interactive Map Frame - Rộng rãi, chi tiết, nổi bật trên màn hình dọc */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-full h-36 sm:h-44 rounded-2xl overflow-hidden border border-wedding-burgundy/25 shadow-xs transition-colors duration-200 hover:border-wedding-burgundy/50 focus-visible:ring-2 focus-visible:ring-wedding-burgundy active:scale-[0.99] cursor-pointer"
              title="Nhấn để mở chỉ đường trên Google Maps"
            >
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  weddingData.event.mapQuery
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0 pointer-events-none scale-102"
                loading="lazy"
                aria-label="Bản đồ địa điểm tiệc cưới"
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-200 pointer-events-none" />

              {/* Floating Map Pin Badge */}
              {/* <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-xs text-[#b16964] text-[10px] sm:text-[11px] font-serif-luxury font-bold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5 pointer-events-none border border-[#b16964]/25">
                <MapPin className="w-3 h-3 text-[#b16964]" />
                <span>Mở Bản Đồ</span>
              </div> */}
            </a>

            {/* Nút Xem Chỉ Đường */}
            {/* <div className="flex justify-center pt-0.5">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#7a1c1a] hover:bg-[#621614] text-white text-xs sm:text-[13px] font-serif-luxury font-bold tracking-[0.18em] uppercase py-2.5 sm:py-3 px-8 sm:px-10 rounded-full shadow-md flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                XEM CHỈ ĐƯỜNG
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
