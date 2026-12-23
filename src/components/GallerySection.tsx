"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { weddingData } from "@/data/wedding-data";

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxImageRef = useRef<HTMLDivElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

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
            y: 30,
            autoAlpha: 0,
            stagger: 0.15,
            duration: 1.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          });
        }

        // 2. Grand Arch Portrait: Clip-path Curtain reveal + Parallax scrub
        const grandCard = galleryRef.current?.querySelector(".grand-card");
        const grandImg = galleryRef.current?.querySelector(".grand-img");
        if (grandCard) {
          gsap.fromTo(
            grandCard,
            {
              clipPath: "inset(12% 8% 12% 8% round 80px)",
              scale: 1.08,
              opacity: 0.4,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: grandCard,
                start: "top 85%",
                end: "center center",
                scrub: 1.2,
              },
            }
          );

          if (grandImg) {
            gsap.to(grandImg, {
              yPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: grandCard,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            });
          }
        }

        // 3. Asymmetric Duo: Fan-out angle rotation & slide
        const duoLeft = galleryRef.current?.querySelector(".duo-card-left");
        const duoRight = galleryRef.current?.querySelector(".duo-card-right");
        if (duoLeft) {
          gsap.from(duoLeft, {
            scrollTrigger: {
              trigger: duoLeft,
              start: "top 88%",
              once: true,
            },
            x: -50,
            rotate: -6,
            autoAlpha: 0,
            scale: 0.92,
            duration: 1.2,
            ease: "back.out(1.5)",
            clearProps: "transform,opacity,visibility",
          });
        }
        if (duoRight) {
          gsap.from(duoRight, {
            scrollTrigger: {
              trigger: duoRight,
              start: "top 88%",
              once: true,
            },
            x: 50,
            rotate: 6,
            autoAlpha: 0,
            scale: 0.92,
            duration: 1.2,
            delay: 0.15,
            ease: "back.out(1.5)",
            clearProps: "transform,opacity,visibility",
          });
        }

        // 4. Polaroid Scrapbook Cards: Photo-drop settling animation
        const polaroidBride = galleryRef.current?.querySelector(".polaroid-bride");
        const polaroidGroom = galleryRef.current?.querySelector(".polaroid-groom");
        if (polaroidBride) {
          gsap.from(polaroidBride, {
            scrollTrigger: {
              trigger: polaroidBride,
              start: "top 88%",
              once: true,
            },
            y: 60,
            rotate: -8,
            scale: 0.86,
            autoAlpha: 0,
            duration: 1.2,
            ease: "back.out(1.8)",
            clearProps: "transform,opacity,visibility",
          });
        }
        if (polaroidGroom) {
          gsap.from(polaroidGroom, {
            scrollTrigger: {
              trigger: polaroidGroom,
              start: "top 88%",
              once: true,
            },
            y: 60,
            rotate: 8,
            scale: 0.86,
            autoAlpha: 0,
            duration: 1.2,
            delay: 0.15,
            ease: "back.out(1.8)",
            clearProps: "transform,opacity,visibility",
          });
        }

        // 5. Panoramic Romance Banner: Center expand wipe
        const panoCard = galleryRef.current?.querySelector(".panoramic-card");
        if (panoCard) {
          gsap.fromTo(
            panoCard,
            {
              clipPath: "inset(0 15% 0 15% round 24px)",
              scale: 1.05,
              opacity: 0.5,
            },
            {
              clipPath: "inset(0 0% 0 0% round 24px)",
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panoCard,
                start: "top 85%",
                end: "center center",
                scrub: 1.2,
              },
            }
          );
        }

        // 6. Editorial Diptych (Photos 6 & 7)
        const diptychLeft = galleryRef.current?.querySelector(".diptych-card-left");
        const diptychRight = galleryRef.current?.querySelector(".diptych-card-right");
        const diptychLeftImg = galleryRef.current?.querySelector(".diptych-img-left");
        const diptychRightImg = galleryRef.current?.querySelector(".diptych-img-right");

        if (diptychLeft) {
          gsap.from(diptychLeft, {
            scrollTrigger: {
              trigger: ".editorial-diptych",
              start: "top 88%",
              once: true,
            },
            x: -30,
            y: 30,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          });
        }

        if (diptychRight) {
          gsap.from(diptychRight, {
            scrollTrigger: {
              trigger: ".editorial-diptych",
              start: "top 88%",
              once: true,
            },
            x: 30,
            y: 40,
            autoAlpha: 0,
            duration: 1.1,
            delay: 0.15,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          });
        }

        // Parallax scrub on diptych images
        if (diptychLeftImg) {
          gsap.to(diptychLeftImg, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: diptychLeft,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        }
        if (diptychRightImg) {
          gsap.to(diptychRightImg, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: diptychRight,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        }

        // 7. Grand Finale Showcase (Photo 8)
        const finaleCard = galleryRef.current?.querySelector(".grand-finale-card");
        const finaleImg = galleryRef.current?.querySelector(".grand-finale-img");
        const finaleContent = galleryRef.current?.querySelector(".grand-finale-content");

        if (finaleCard) {
          gsap.from(finaleCard, {
            scrollTrigger: {
              trigger: finaleCard,
              start: "top 85%",
              once: true,
            },
            y: 40,
            scale: 0.93,
            autoAlpha: 0,
            duration: 1.2,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          });

          if (finaleImg) {
            gsap.to(finaleImg, {
              yPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: finaleCard,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            });
          }

          if (finaleContent) {
            gsap.from(finaleContent.children, {
              scrollTrigger: {
                trigger: finaleCard,
                start: "top 80%",
                once: true,
              },
              y: 20,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.9,
              delay: 0.2,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility",
            });
          }
        }

        // 8. Album Coda transition
        const albumCoda = galleryRef.current?.querySelector(".album-coda");
        if (albumCoda) {
          gsap.from(albumCoda, {
            scrollTrigger: {
              trigger: albumCoda,
              start: "top 95%",
              once: true,
            },
            autoAlpha: 0,
            y: 15,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });
        }
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

  return (
    <section ref={sectionRef} id="gallery-section" className="py-6 sm:py-8 px-4 text-center">
      {/* Title */}
      <div ref={headerRef} className="mb-8">
        <div className="flex items-center justify-center gap-2.5 mb-1.5 text-wedding-burgundy">
          <span className="h-[1px] w-6 sm:w-10 bg-wedding-burgundy/25" />
          <span className="font-serif-luxury text-sm font-medium">
            Khoảnh Khắc Hạnh Phúc
          </span>
          <span className="h-[1px] w-6 sm:w-10 bg-wedding-burgundy/25" />
        </div>
        <h3 className="text-4xl sm:text-5xl font-script text-wedding-burgundy mt-1 mb-2 drop-shadow-2xs">
          Sweet Moments
        </h3>
        <p className="text-xs text-wedding-subtext font-light max-w-xs mx-auto">
          Từng ánh mắt, nụ cười lưu giữ trọn vẹn tình yêu của chúng mình
        </p>
      </div>

      {/* Editorial Scrapbook Gallery Layout with Smooth Transitions */}
      <div ref={galleryRef} className="max-w-[460px] mx-auto space-y-6">
        {/* 1. Grand Feature Portrait (Arch Luxury Frame with Parallax) */}
        <div
          onClick={() => openPhoto(0)}
          className="gallery-card grand-card group relative w-full aspect-[4/5] rounded-t-[160px] rounded-b-3xl overflow-hidden cursor-pointer shadow-xl border-4 border-white/95 bg-white motion-safe:transition-shadow duration-500 hover:shadow-2xl"
        >
          <div className="grand-img relative w-full h-[115%] -top-[7%]">
            <Image
              src={weddingData.gallery[0].src}
              alt={weddingData.gallery[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 500px) 100vw, 460px"
              priority
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-85 pointer-events-none" />

          <div className="absolute bottom-5 inset-x-6 text-center text-white pointer-events-none space-y-0.5">
            <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow-xs block">
              Sweet Moments
            </span>
            <h4 className="text-2xl sm:text-3xl font-script text-white drop-shadow-md">
              Ngọc Trâm &amp; Lương Huy
            </h4>
          </div>
        </div>

        {/* 2. Asymmetric Duo: Elegant Portrait + Quote Card */}
        <div className="grid grid-cols-2 gap-3.5 items-center">
          {/* Left: Romantic Vertical Portrait */}
          <div
            onClick={() => openPhoto(1)}
            className="gallery-card duo-card-left group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-md border-2 border-white/90 bg-white motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl motion-safe:hover:rotate-1"
          >
            <Image
              src={weddingData.gallery[1].src}
              alt={weddingData.gallery[1].alt}
              fill
              className="object-cover"
              sizes="(max-width: 500px) 50vw, 230px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 text-left pointer-events-none">
              <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow block">
                Cô dâu
              </span>
              <p className="text-sm font-serif-luxury text-white drop-shadow font-medium">
                Ngọc Trâm
              </p>
            </div>
          </div>

          {/* Right: Close-up Bride Photo + Romantic Quote */}
          <div className="space-y-3">
            <div
              onClick={() => openPhoto(2)}
              className="gallery-card duo-card-right group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-md border-2 border-white/90 bg-white motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl motion-safe:hover:-rotate-1"
            >
              <Image
                src={weddingData.gallery[2].src}
                alt={weddingData.gallery[2].alt}
                fill
                className="object-cover"
                sizes="(max-width: 500px) 50vw, 230px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-3 text-left pointer-events-none">
                <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow block">
                  Nụ cười
                </span>
                <p className="text-xs font-serif-luxury text-white drop-shadow font-medium">
                  Rạng rỡ ngày vui
                </p>
              </div>
            </div>

            <div className="gallery-card bg-white/95 p-3.5 rounded-2xl border border-wedding-softpink/40 text-center shadow-xs motion-safe:transition-shadow hover:shadow-md">
              <p className="text-[11px] font-serif-luxury italic text-wedding-burgundy leading-relaxed">
                “Bởi vì yêu anh, em thấy thế giới này dịu dàng hơn biết mấy…”
              </p>
            </div>
          </div>
        </div>

        {/* 3. Polaroid Scrapbook Cards (Bride & Groom Duo) */}
        <div className="grid grid-cols-2 gap-3.5 pt-2">
          {/* Bride / Couple Polaroid */}
          <div
            onClick={() => openPhoto(4)}
            className="gallery-card polaroid-bride group bg-white p-2.5 pb-4 rounded-xl shadow-md border border-wedding-softpink/30 cursor-pointer -rotate-1 hover:rotate-0 motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-100 mb-2">
              <Image
                src={weddingData.gallery[4].src}
                alt={weddingData.gallery[4].alt}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xs font-script text-wedding-burgundy tracking-wide">
              Ngọc Trâm &amp; Lương Huy
            </p>
          </div>

          {/* Groom Polaroid */}
          <div
            onClick={() => openPhoto(3)}
            className="gallery-card polaroid-groom group bg-white p-2.5 pb-4 rounded-xl shadow-md border border-wedding-softpink/30 cursor-pointer rotate-1 hover:rotate-0 motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-100 mb-2">
              <Image
                src={weddingData.gallery[3].src}
                alt={weddingData.gallery[3].alt}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xs font-script text-wedding-burgundy tracking-wide">
              Chú rể Lương Huy
            </p>
          </div>
        </div>

        {/* 4. Panoramic Romance Banner */}
        <div
          onClick={() => openPhoto(5)}
          className="gallery-card panoramic-card group relative w-full aspect-[16/9] rounded-3xl overflow-hidden cursor-pointer shadow-lg border-3 border-white bg-white motion-safe:transition-shadow duration-300 hover:shadow-xl"
        >
          <Image
            src={weddingData.gallery[5].src}
            alt={weddingData.gallery[5].alt}
            fill
            className="object-cover"
            sizes="(max-width: 500px) 100vw, 460px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-4 text-left pointer-events-none">
            <span className="text-xs font-serif-luxury text-white/80 block">
              Forever and always
            </span>
            <span className="text-sm font-serif-luxury text-white font-medium">
              Tình yêu nở hoa
            </span>
          </div>
        </div>

        {/* 5. Editorial Romance Diptych (Photos 6 & 7) */}
        <div className="editorial-diptych grid grid-cols-2 gap-3.5 items-start pt-2">
          {/* Left Column: Portrait Photo 6 with Integrated Typography */}
          <div
            onClick={() => openPhoto(6)}
            className="gallery-card diptych-card-left group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer shadow-md border-2 border-white bg-white motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative w-full h-[112%] -top-[6%]">
              <Image
                src={weddingData.gallery[6].src}
                alt={weddingData.gallery[6].alt}
                fill
                className="diptych-img-left object-cover"
                sizes="(max-width: 500px) 50vw, 230px"
              />
            </div>

            {/* Subtle photographic vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

            {/* Integrated Typography */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 text-left pointer-events-none">
              <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow-xs block">
                Nụ cười
              </span>
              <p className="text-sm sm:text-base font-serif-luxury text-white drop-shadow font-medium mt-0.5">
                Nụ cười trọn vẹn
              </p>
              <p className="text-[10px] font-serif italic text-white/90 drop-shadow line-clamp-1 mt-0.5">
                “Ánh dương dịu dàng của đời anh”
              </p>
            </div>
          </div>

          {/* Right Column: Staggered Portrait Photo 7 with Integrated Typography */}
          <div className="pt-6 sm:pt-8">
            <div
              onClick={() => openPhoto(7)}
              className="gallery-card diptych-card-right group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer shadow-md border-2 border-white bg-white motion-safe:transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative w-full h-[112%] -top-[6%]">
                <Image
                  src={weddingData.gallery[7].src}
                  alt={weddingData.gallery[7].alt}
                  fill
                  className="diptych-img-right object-cover"
                  sizes="(max-width: 500px) 50vw, 230px"
                />
              </div>

              {/* Subtle photographic vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

              {/* Integrated Typography */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-left pointer-events-none">
                <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow-xs block">
                  Bình yên
                </span>
                <p className="text-sm sm:text-base font-serif-luxury text-white drop-shadow font-medium mt-0.5">
                  Tình yêu nở hoa
                </p>
                <p className="text-[10px] font-serif italic text-white/90 drop-shadow line-clamp-1 mt-0.5">
                  “Chạm vào bình yên bên em”
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Under-Quote spanning both columns */}
          <div className="col-span-2 pt-2 text-center">
            <p className="text-[11px] font-serif-luxury italic text-wedding-burgundy/90 leading-relaxed max-w-xs mx-auto">
              “Hạnh phúc không phải đích đến, mà là hành trình chúng mình cùng nhau bước qua mọi thăng trầm.”
            </p>
          </div>
        </div>

        {/* 6. Grand Finale Masterpiece Showcase (Photo 8) */}
        <div
          onClick={() => openPhoto(8)}
          className="gallery-card grand-finale-card group relative w-full aspect-[4/5] sm:aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer shadow-xl border-4 border-white bg-white motion-safe:transition-shadow duration-500 hover:shadow-2xl mt-4"
        >
          {/* Inner image with parallax */}
          <div className="grand-finale-img-wrapper relative w-full h-[115%] -top-[7%]">
            <Image
              src={weddingData.gallery[8].src}
              alt={weddingData.gallery[8].alt}
              fill
              className="grand-finale-img object-cover"
              sizes="(max-width: 500px) 100vw, 460px"
            />
          </div>

          {/* Luxury Multi-layer Vignette & Framing */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20 pointer-events-none" />
          <div className="absolute inset-3 border border-white/25 rounded-2xl pointer-events-none" />

          {/* Top Integrated Editorial Signature */}
          <div className="absolute top-5 inset-x-6 flex items-center justify-between text-white/90 pointer-events-none">
            <span className="text-xs font-serif-luxury drop-shadow">
              15 . 12 . 2026
            </span>
            <span className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow">
              Trâm &amp; Huy
            </span>
          </div>

          {/* Bottom Integrated Typography */}
          <div className="grand-finale-content absolute bottom-6 inset-x-6 text-center pointer-events-none space-y-1.5">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="h-[0.5px] w-8 bg-wedding-goldlight/70" />
              <p className="text-xs font-serif-luxury text-wedding-goldlight drop-shadow-xs">
                Forever &amp; Always
              </p>
              <span className="h-[0.5px] w-8 bg-wedding-goldlight/70" />
            </div>

            <h3 className="text-3xl sm:text-5xl font-script text-white drop-shadow-md leading-tight">
              Bên Nhau Trọn Đời
            </h3>

            <p className="text-xs sm:text-sm font-serif italic text-white/95 max-w-xs mx-auto drop-shadow-sm leading-relaxed pt-1">
              “Nguyện cùng anh đi qua ngàn mùa hoa nở, ngắm hoàng hôn buông dưới mái hiên nhà.”
            </p>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Animated Entrance & Navigation */}
      {activePhotoIndex !== null && (
        <div
          ref={lightboxRef}
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-pointer select-none"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2.5 rounded-full bg-white/15 hover:bg-white/25 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left / Previous button */}
          <button
            type="button"
            onClick={prevPhoto}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90 p-2.5 rounded-full bg-black/70 hover:bg-black/90 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right / Next button */}
          <button
            type="button"
            onClick={nextPhoto}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90 p-2.5 rounded-full bg-black/70 hover:bg-black/90 z-50 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Photo Frame */}
          <div
            ref={lightboxImageRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[480px] max-h-[80vh] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-black"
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
              <p className="text-xs font-light text-white/95 mb-1 drop-shadow">
                {weddingData.gallery[activePhotoIndex].alt}
              </p>
              <span className="text-xs text-white/70 font-sans">
                {activePhotoIndex + 1} / {weddingData.gallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
