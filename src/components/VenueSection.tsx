"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Navigation, Calendar as CalendarIcon, Clock } from "lucide-react";
import { weddingData } from "@/data/wedding-data";

export default function VenueSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const venueNameRef = useRef<HTMLHeadingElement>(null);
  const addressRef = useRef<HTMLDivElement>(null);
  const timeBadgeRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Card entrance
        gsap.from(cardRef.current, {
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 88%",
            once: true,
          },
          y: 30,
          scale: 0.97,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        // Content stagger after card begins showing
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 82%",
            once: true,
          },
          defaults: { ease: "power2.out", clearProps: "transform,opacity" },
        });

        tl.from(badgeRef.current, { autoAlpha: 0, y: 12, duration: 0.55 });
        tl.from(venueNameRef.current, { autoAlpha: 0, y: 14, duration: 0.65 }, "-=0.3");
        tl.from(addressRef.current, { autoAlpha: 0, y: 10, duration: 0.55 }, "-=0.25");
        tl.from(timeBadgeRef.current, { autoAlpha: 0, y: 10, scale: 0.97, duration: 0.6 }, "-=0.2");
        tl.from(mapRef.current, { autoAlpha: 0, y: 14, scale: 0.98, duration: 0.75, ease: "power3.out" }, "-=0.2");
        if (actionsRef.current?.children) {
          tl.from(
            Array.from(actionsRef.current.children),
            {
              autoAlpha: 0,
              y: 8,
              stagger: 0.12,
              duration: 0.5,
              ease: "back.out(1.4)",
            },
            "-=0.15"
          );
        }
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    weddingData.event.mapQuery
  )}`;

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Lễ Vu Quy: ${weddingData.bride.shortName} & ${weddingData.groom.shortName}`
  )}&dates=20261215T033000Z/20261215T060000Z&details=${encodeURIComponent(
    `Trân trọng kính mời quý khách tham dự Tiệc mừng Lễ Vu Quy tại ${weddingData.event.venueName}`
  )}&location=${encodeURIComponent(weddingData.event.venueAddress)}`;

  return (
    <section ref={sectionRef} className="py-12 px-4 text-center">
      <div
        ref={cardRef}
        className="max-w-[440px] mx-auto rounded-3xl shadow-lg border border-wedding-softpink/50 overflow-hidden text-center motion-safe:transition-shadow duration-300 hover:shadow-xl"
        style={{
          backgroundImage: "url('/assets/venue-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white/95 p-6 sm:p-7 rounded-3xl">
        <span ref={badgeRef} className="font-serif-luxury text-sm text-wedding-burgundy font-medium">
          Địa điểm tổ chức
        </span>

        <h3 ref={venueNameRef} className="text-2xl sm:text-3xl font-serif-luxury font-bold text-wedding-burgundy mt-1.5 mb-1">
          {weddingData.event.venueName}
        </h3>

        <div ref={addressRef} className="flex items-center justify-center gap-2 text-xs text-wedding-subtext mb-4">
          <MapPin className="w-3.5 h-3.5 text-wedding-burgundy flex-shrink-0" />
          <span>{weddingData.event.venueAddress}</span>
        </div>

        {/* Time Badge */}
        <div ref={timeBadgeRef} className="bg-wedding-bg py-3 px-4 rounded-2xl border border-wedding-softpink/40 flex items-center justify-around text-xs text-wedding-ink mb-6">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-wedding-burgundy" />
            <span className="font-semibold">{weddingData.event.time}</span>
          </div>
          <div className="w-[1px] h-4 bg-wedding-softpink" />
          <div className="flex items-center gap-1.5">
            <CalendarIcon className="w-4 h-4 text-wedding-burgundy" />
            <span>Thứ Năm, 15.12.2026</span>
          </div>
        </div>

        {/* Map Preview Container with Romantic Heart Pin */}
        <div ref={mapRef} className="relative w-full h-48 rounded-2xl overflow-hidden shadow-inner border border-wedding-softpink/40 mb-6 bg-wedding-bg">
          {/* Map background image preview */}
          <iframe
            title="Bản đồ địa điểm tổ chức"
            width="100%"
            height="100%"
            className="border-0 grayscale-[30%] contrast-[105%]"
            src="https://maps.google.com/maps?q=Trong+Dong+Palace+18A+Ly+Van+Phuc+Ha+Noi&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          />

          {/* Direct link overlay */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-2.5 right-2.5 bg-white/95 hover:bg-white text-wedding-burgundy text-[11px] font-medium px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 motion-safe:transition-transform duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy cursor-pointer"
          >
            <Navigation className="w-3 h-3 text-wedding-burgundy" />
            <span>Mở Google Maps</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div ref={actionsRef} className="grid grid-cols-2 gap-3">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-wedding-burgundy hover:bg-wedding-darkred text-white text-xs font-serif-luxury font-medium py-2.5 px-3 rounded-xl shadow-xs flex items-center justify-center gap-1.5 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Chỉ đường</span>
          </a>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-wedding-bg text-wedding-burgundy border border-wedding-burgundy/30 text-xs font-serif-luxury font-medium py-2.5 px-3 rounded-xl shadow-xs flex items-center justify-center gap-1.5 motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy cursor-pointer"
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Thêm vào lịch</span>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
