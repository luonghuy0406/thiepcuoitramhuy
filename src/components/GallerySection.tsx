"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";
import { useReveal } from "@/lib/useReveal";

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxImageRef = useRef<HTMLDivElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useReveal(sectionRef);

  // Keyboard navigation for Lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev + 1) % weddingData.gallery.length : null
        );
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev !== null
            ? (prev - 1 + weddingData.gallery.length) % weddingData.gallery.length
            : null
        );
      }
    },
    [activePhotoIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const openPhoto = (index: number) => {
    setActivePhotoIndex(index);
    // Smooth entrance animation for lightbox modal
    requestAnimationFrame(() => {
      if (lightboxRef.current && lightboxImageRef.current) {
        gsap.fromTo(
          lightboxRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" }
        );
        gsap.fromTo(
          lightboxImageRef.current,
          { scale: 0.9, opacity: 0, y: 15 },
          { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.4)" }
        );
      }
    });
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      if (lightboxImageRef.current) {
        gsap.fromTo(
          lightboxImageRef.current,
          { opacity: 0.3, x: 20, scale: 0.98 },
          { opacity: 1, x: 0, scale: 1, duration: 0.35, ease: "power2.out" }
        );
      }
      setActivePhotoIndex((activePhotoIndex + 1) % weddingData.gallery.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      if (lightboxImageRef.current) {
        gsap.fromTo(
          lightboxImageRef.current,
          { opacity: 0.3, x: -20, scale: 0.98 },
          { opacity: 1, x: 0, scale: 1, duration: 0.35, ease: "power2.out" }
        );
      }
      setActivePhotoIndex(
        (activePhotoIndex - 1 + weddingData.gallery.length) %
          weddingData.gallery.length
      );
    }
  };

  /** Khung ảnh bấm được; ảnh bên trong trôi chậm hơn khung */
  const photo = (index: number, frame: string, children?: React.ReactNode, delay = 0) => (
    <button
      type="button"
      data-r="photo"
      data-d={delay}
      onClick={() => openPhoto(index)}
      aria-label={`Xem ảnh lớn: ${weddingData.gallery[index].alt}`}
      className={`photo relative block w-full overflow-hidden bg-wedding-softpink cursor-pointer ${frame}`}
    >
      <span data-px="4" className="absolute inset-x-0 -inset-y-[6%] block">
        <Image src={weddingData.gallery[index].src} alt="" fill sizes="(max-width: 500px) 100vw, 460px" className="object-cover" />
      </span>
      {children}
    </button>
  );
  const shade = "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4a1f28]/80 to-transparent text-white";

  const polaroid = (index: number, caption: string, tilt: string, delay: number) => (
    <div className={`${tilt} bg-white p-2 pb-3 rounded-lg shadow-soft`}>
      {photo(index, "aspect-square rounded", undefined, delay)}
      <p className="font-script whitespace-nowrap text-[min(5.5vw,23px)] leading-tight text-wedding-burgundy mt-2.5">{caption}</p>
    </div>
  );

  return (
    <section ref={sectionRef} id="gallery-section" className="pt-12 pb-4 px-4 text-center">
      <SectionDivider variant={1} className="mb-7" />
      <p data-r="up" className="font-serif-luxury text-base text-wedding-subtext">Khoảnh Khắc Hạnh Phúc</p>
      <h2 data-r="write" data-d="0.2" className="font-script text-[54px] leading-[1.15] text-wedding-royalwine">
        Sweet Moments
      </h2>
      <p data-r="up" data-d="0.5" className="text-[15px] leading-relaxed text-wedding-subtext max-w-[19rem] mx-auto mt-1 mb-8">
        Từng ánh mắt, nụ cười lưu giữ trọn vẹn tình yêu của chúng mình
      </p>

      <div className="max-w-[460px] mx-auto space-y-4">
        <div className="arch-frame">
          {photo(
            0,
            "aspect-[4/5] !rounded-t-[220px] rounded-b-2xl",
            <span className={`${shade} pt-24 pb-6 block`}>
              <span className="block font-script whitespace-nowrap text-[min(8.2vw,41px)] leading-tight">Ngọc Trâm &amp; Lương Huy</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1.12fr_1fr] gap-4 pt-2">
          {photo(1, "h-full min-h-[280px] rounded-2xl")}
          <div className="space-y-4">
            {photo(2, "aspect-[4/3] rounded-2xl", undefined, 0.2)}
            <p data-r="up" data-d="0.4" className="font-serif-luxury italic text-[17px] leading-relaxed text-wedding-burgundy px-1 py-2">
              “Bởi vì yêu anh, em thấy thế giới này dịu dàng hơn biết mấy…”
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-3">
          {polaroid(4, "Trâm & Huy", "-rotate-2", 0)}
          {polaroid(3, "Chú rể Lương Huy", "rotate-2 translate-y-4", 0.25)}
        </div>

        <div className="-mx-4 pt-6">{photo(5, "aspect-[3/2]")}</div>
        <p data-r="up" className="font-script text-[32px] leading-tight text-wedding-burgundy">Tình yêu nở hoa</p>

        <div className="grid grid-cols-2 gap-4 items-start pt-2">
          {photo(6, "aspect-[3/4] rounded-2xl")}
          <div className="pt-10">{photo(7, "aspect-[3/4] rounded-2xl", undefined, 0.25)}</div>
        </div>
        <p data-r="up" className="font-serif-luxury italic text-[17px] leading-relaxed text-wedding-burgundy max-w-[21rem] mx-auto py-4">
          “Hạnh phúc không phải đích đến, mà là hành trình chúng mình cùng nhau bước qua mọi thăng trầm.”
        </p>

        {photo(
          8,
          "aspect-[3/4] rounded-2xl",
          <>
            <span className="absolute inset-2.5 border border-white/40 rounded-xl" />
            <span className={`${shade} pt-32 pb-8 px-7 block`}>
              <span className="block font-script whitespace-nowrap text-[min(9.4vw,47px)] leading-tight">Bên Nhau Trọn Đời</span>
              <span className="block font-serif-luxury italic text-base leading-relaxed mt-2">
                “Nguyện cùng anh đi qua ngàn mùa hoa nở, ngắm hoàng hôn buông dưới mái hiên nhà.”
              </span>
            </span>
          </>
        )}
      </div>

      {/* Fullscreen Lightbox Modal with Animated Entrance & Navigation */}
      {activePhotoIndex !== null && createPortal(
        <div
          ref={lightboxRef}
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-50 bg-[#2c1418]/95 flex items-center justify-center p-4 cursor-pointer select-none"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            aria-label="Đóng"
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2.5 rounded-full bg-white/15 hover:bg-white/25 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left / Previous button */}
          <button
            type="button"
            onClick={prevPhoto}
            aria-label="Ảnh trước"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90 p-2.5 rounded-full bg-white/15 hover:bg-white/25 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right / Next button */}
          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Ảnh sau"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90 p-2.5 rounded-full bg-white/15 hover:bg-white/25 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Photo Frame */}
          <div
            ref={lightboxImageRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[480px] max-h-[80vh] aspect-[3/4] rounded-2xl overflow-hidden "
          >
            <Image
              src={weddingData.gallery[activePhotoIndex].src}
              alt={weddingData.gallery[activePhotoIndex].alt}
              fill
              className="object-contain"
              priority
            />

            {/* Photo Counter & Caption */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-center text-white">
              <p className="text-[15px] text-white mb-1 drop-shadow">
                {weddingData.gallery[activePhotoIndex].alt}
              </p>
              <span className="text-xs text-white/70 font-sans">
                {activePhotoIndex + 1} / {weddingData.gallery.length}
              </span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
