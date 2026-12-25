"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import { CalendarHeart } from "lucide-react";
import { weddingData } from "@/data/wedding-data";
import SectionDivider from "@/components/SectionDivider";
import { useReveal } from "@/lib/useReveal";
import { tossPetals } from "@/components/PetalsCanvas";
import AddToCalendarModal from "@/components/AddToCalendarModal";
import {
  addToCalendarByDevice,
  weddingCalendarEvent,
} from "@/data/calendar-event";

// Helper to calculate exact time remaining
const calculateTimeLeft = () => {
  const targetDate = new Date(weddingData.event.dateISO).getTime();
  const now = Date.now();
  const difference = targetDate - now;

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  }
  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
};

export default function CountdownSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  // State mở popup/bottom sheet Lưu Ngày Cưới
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);

  // Xử lý khi nhấn nút Lưu Ngày Cưới: tự động nhận biết thiết bị và tải .ics / mở lịch ngay lập tức
  const handleAddToCalendar = () => {
    addToCalendarByDevice(weddingCalendarEvent);
    setIsCalendarModalOpen(true);
  };

  // Initialize countdown state immediately to avoid 00:00:00 flash
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  // Khi trái tim ngày cưới hiện ra thì tung một nắm cánh hoa từ đó
  const heartRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => {
          const r = heartRef.current?.getBoundingClientRect();
          if (r) tossPetals(r.x + r.width / 2, r.y + r.height / 2, 22);
        }, 1500);
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    if (heartRef.current) io.observe(heartRef.current);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  // Các ô ngày trong tháng cưới
  const { calendarCells, eventDay } = useMemo(() => {
    const year = weddingData.event.year;
    const month = weddingData.event.month;
    const day = weddingData.event.day;

    const firstDay = new Date(year, month - 1, 1);
    const totalDays = new Date(year, month, 0).getDate();

    // Monday-first offset: Mon=0, Tue=1, ..., Sun=6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push(d);
    }

    return { calendarCells: cells, eventDay: day };
  }, []);

  useEffect(() => {
    // Guaranteed countdown interval update
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <section ref={sectionRef} id="countdown-section" className="w-full px-4 pt-12 pb-4 relative z-10 text-center">
      <SectionDivider variant={2} className="mb-8" />

      <div className="w-full max-w-[460px] mx-auto">
        <p data-r="write" className="font-script text-[34px] leading-tight text-wedding-rosedeep">Save The Date</p>
        <h2 data-r="up" data-d="0.3" className="font-serif-luxury font-semibold text-[min(6.6vw,27px)] leading-tight whitespace-nowrap text-wedding-royalwine mt-1">
          Đếm Ngược Ngày Chung Đôi
        </h2>

        <div data-r="up" className="grid grid-cols-4 my-7 divide-x divide-wedding-softpink">
          {[
            { label: "Ngày", value: timeLeft.days },
            { label: "Giờ", value: timeLeft.hours },
            { label: "Phút", value: timeLeft.minutes },
            { label: "Giây", value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label}>
              <span className="block overflow-hidden h-[52px]">
                {/* số mới trượt lên thay số cũ */}
                <span
                  key={item.value}
                  suppressHydrationWarning
                  className="tick block font-serif-luxury font-semibold text-[42px] leading-[52px] lining-nums tabular-nums text-wedding-burgundy"
                >
                  {String(item.value).padStart(2, "0")}
                </span>
              </span>
              <span className="text-sm text-wedding-subtext">{item.label}</span>
            </div>
          ))}
        </div>

        <div data-r="up" className="card px-4 pt-4 pb-5">
          <div className="flex items-baseline justify-between border-b border-wedding-softpink pb-2.5 mb-2 px-1 font-serif-luxury lining-nums">
            <span className="text-lg font-semibold text-wedding-royalwine">
              Tháng {weddingData.event.month}, {weddingData.event.year}
            </span>
            <span className="text-sm italic text-wedding-subtext">11 tháng 3 âm lịch</span>
          </div>
          <div className="grid grid-cols-7 text-center text-sm">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
              <span key={d} className={`py-1.5 font-semibold ${d === "CN" ? "text-wedding-crimson" : "text-wedding-subtext"}`}>
                {d}
              </span>
            ))}
            {calendarCells.map((day, idx) =>
              day === eventDay ? (
                <span key={idx} ref={heartRef} className="relative h-10 grid place-items-center">
                  <span className="heart-ring" aria-hidden="true" />
                  <span data-r="pop" data-d="0.9" className="absolute -inset-y-1.5 inset-x-0">
                    <Image src="/assets/hoatiet/tim.webp" alt="" fill sizes="64px" className="object-contain" />
                  </span>
                  <span className="relative font-serif-luxury font-bold text-base lining-nums text-wedding-royalwine">{day}</span>
                </span>
              ) : (
                <span key={idx} className={`h-10 grid place-items-center text-[15px] ${idx % 7 === 6 ? "text-wedding-crimson" : "text-wedding-text"}`}>
                  {day}
                </span>
              )
            )}
          </div>
        </div>

        <button type="button" onClick={handleAddToCalendar} className="btn btn-satin mt-5 w-full">
          <CalendarHeart className="w-[18px] h-[18px]" />
          Lưu Ngày Cưới
        </button>
      </div>

      {/* Popup / Bottom Sheet Lưu Ngày Cưới (Apple Calendar, Google Calendar, .ics) */}
      <AddToCalendarModal
        isOpen={isCalendarModalOpen}
        onClose={() => setIsCalendarModalOpen(false)}
      />
    </section>
  );
}
