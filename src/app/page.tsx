"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import AudioPlayer from "@/components/AudioPlayer";
import EnvelopeModal from "@/components/EnvelopeModal";
import PetalsCanvas, { tossPetals } from "@/components/PetalsCanvas";
import HeroSection from "@/components/HeroSection";
import FormalInvitationSection from "@/components/FormalInvitationSection";
import CountdownSection from "@/components/CountdownSection";
import GallerySection from "@/components/GallerySection";
import RsvpSection from "@/components/RsvpSection";
import ThankYouSection from "@/components/ThankYouSection";
import FloatingToolbar from "@/components/FloatingToolbar";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

export default function Home() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [openingStarted, setOpeningStarted] = useState(false);
  const [musicTriggered, setMusicTriggered] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const autoScrollActiveRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  // Ensure page always starts at top on refresh, avoiding browser scroll cache issues
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      // Immediately reset scroll position to top
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });

      // Before unload / reload, reset scroll position so browser doesn't record non-zero scroll
      const handleBeforeUnload = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      };

      // PageShow handles both initial load and restore from BFCache (Back-Forward Cache)
      const handlePageShow = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      };

      window.addEventListener("beforeunload", handleBeforeUnload);
      window.addEventListener("pageshow", handlePageShow);
      window.addEventListener("load", handlePageShow);

      // Micro-tick safeguard in case of asynchronous layout shifts during hydration
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, 60);

      return () => {
        window.removeEventListener("beforeunload", handleBeforeUnload);
        window.removeEventListener("pageshow", handlePageShow);
        window.removeEventListener("load", handlePageShow);
        clearTimeout(timer);
      };
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("opened") === "1" || params.get("opened") === "true") {
        setEnvelopeOpened(true);
        setOpeningStarted(true);
      }

      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [envelopeOpened]);

  // Track scroll progress for subtle rose-gold reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(window.scrollY / maxScroll, 1));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stop auto-scroll and remove user interaction listeners
  const stopAutoScroll = useCallback(() => {
    if (!autoScrollActiveRef.current) return;
    autoScrollActiveRef.current = false;
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    setIsAutoScrolling(false);

    window.removeEventListener("wheel", stopAutoScroll);
    window.removeEventListener("touchmove", stopAutoScroll);
    window.removeEventListener("pointerdown", stopAutoScroll);
    window.removeEventListener("keydown", handleKeyCancel);
  }, []);

  const handleKeyCancel = useCallback(
    (e: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Space",
          "Home",
          "End",
        ].includes(e.code)
      ) {
        stopAutoScroll();
      }
    },
    [stopAutoScroll]
  );

  // Start slow cinematic auto-scroll from top to bottom
  const startAutoScroll = useCallback(() => {
    stopAutoScroll();
    autoScrollActiveRef.current = true;
    setIsAutoScrolling(true);

    // Register listeners: any manual scroll or interaction immediately cancels auto-scroll
    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchmove", stopAutoScroll, { passive: true });
    window.addEventListener("pointerdown", stopAutoScroll, { passive: true });
    window.addEventListener("keydown", handleKeyCancel, { passive: true });

    let startTime: number | null = null;
    let lastTime: number | null = null;
    let pos = window.scrollY; // cộng dồn phần lẻ, nếu không trình duyệt làm tròn về 0 và trang đứng yên
    const targetSpeed = 42; // 42 pixel mỗi giây (thư thái, dễ đọc)

    const step = (now: number) => {
      if (!autoScrollActiveRef.current) return;

      if (startTime === null) startTime = now;
      if (lastTime === null) lastTime = now;

      const elapsed = (now - startTime) / 1000;
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      // Smooth ease-in acceleration for the first 3 seconds
      const easeFactor = Math.min(elapsed / 3, 1);
      const currentSpeed = targetSpeed * easeFactor;
      const scrollStep = delta * currentSpeed;

      // Check if user has reached bottom of page
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 6) {
        stopAutoScroll();
        return;
      }

      pos += scrollStep;
      window.scrollTo({ top: pos, behavior: "instant" });
      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
  }, [stopAutoScroll, handleKeyCancel]);

  const toggleAutoScroll = () => {
    if (isAutoScrolling) {
      stopAutoScroll();
    } else {
      startAutoScroll();
    }
  };

  const requestFullScreen = () => {
    if (typeof document === "undefined") return;
    try {
      const docEl = document.documentElement as any;
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else if (docEl.mozRequestFullScreen) {
        docEl.mozRequestFullScreen();
      } else if (docEl.msRequestFullscreen) {
        docEl.msRequestFullscreen();
      }
    } catch {
      // Bỏ qua nếu chính sách bảo mật của trình duyệt chặn fullscreen
    }
  };

  const handleStartOpening = () => {
    setMusicTriggered(true);
    // Kích hoạt toàn màn hình khi người dùng chạm mở thiệp (hỗ trợ Android Chrome, Samsung Internet, Desktop)
    requestFullScreen();

    // Thiệp cưới bên trong dần phóng to vừa khít khung hình khi 2 cánh cửa mở ra
    const content = document.getElementById("wedding-content");
    if (content) {
      gsap.fromTo(
        content,
        { scale: 0.94, opacity: 0.4, transformOrigin: "top center" },
        {
          scale: 1,
          opacity: 1,
          duration: 3,
          delay: 2,
          ease: "power2.out",
        }
      );
    }
  };

  const handleReveal = () => {
    // Kích hoạt hiệu ứng xuất hiện chữ đúng thời điểm cánh cửa phong bì mở ra và bắt đầu mờ đi
    setOpeningStarted(true);
    tossPetals(window.innerWidth / 2, window.innerHeight * 0.45, 46);
  };

  const handleOpened = () => {
    setEnvelopeOpened(true);
    setOpeningStarted(true);
    const content = document.getElementById("wedding-content");
    if (content) {
      gsap.set(content, { scale: 1, opacity: 1, clearProps: "transform" });
    }
    // Reset to top cleanly
    window.scrollTo({ top: 0, behavior: "instant" });

    // Begin slow cinematic auto-scroll after user enjoys the hero section (6.5s)
    setTimeout(() => {
      const still = window.scrollY < 8;
      if (still && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) startAutoScroll();
    }, 6500);
  };

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener("wheel", stopAutoScroll);
      window.removeEventListener("touchmove", stopAutoScroll);
      window.removeEventListener("pointerdown", stopAutoScroll);
      window.removeEventListener("keydown", handleKeyCancel);
    };
  }, [stopAutoScroll, handleKeyCancel]);

  return (
    <main className="relative w-full pb-0">
      {/* Rose-Gold Scroll Progress Indicator at Top */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none">
        <div
          className="h-full w-full bg-gradient-to-r from-wedding-softpink via-wedding-rose to-wedding-burgundy origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Cánh hoa rơi chậm trên toàn khung hình */}
      <PetalsCanvas />

      {/* Floating Audio Player (Top Right) */}
      <AudioPlayer autoPlayTrigger={musicTriggered || envelopeOpened} />

      {/* 3D Envelope Opening Screen */}
      {!envelopeOpened && (
        <EnvelopeModal
          onStart={handleStartOpening}
          onReveal={handleReveal}
          onOpened={handleOpened}
        />
      )}

      {/* Main Wedding Invitation Sections - 1 Screen Per Section */}
      <div id="wedding-content" className="relative z-10 w-full">
        <HeroSection isOpeningTriggered={openingStarted || envelopeOpened} />
        <FormalInvitationSection />
        <CountdownSection />
        <GallerySection />
        <RsvpSection />
        <ThankYouSection />
      </div>

      {/* Floating Action Bar (Bottom Right) */}
      <FloatingToolbar
        isAutoScrolling={isAutoScrolling}
        onToggleAutoScroll={toggleAutoScroll}
      />
    </main>
  );
}
