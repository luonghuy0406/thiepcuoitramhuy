"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Heart, Maximize2, Minimize2 } from "lucide-react";

interface FloatingToolbarProps {
  isAutoScrolling?: boolean;
  onToggleAutoScroll?: () => void;
}

export default function FloatingToolbar({
  isAutoScrolling,
  onToggleAutoScroll,
}: FloatingToolbarProps) {
  const [likes, setLikes] = useState(1024);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const heartsPoolRef = useRef<HTMLDivElement>(null);
  const pendingLikesRef = useRef(0);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Kiểm tra thiết bị có hỗ trợ Toàn màn hình hay không (iPhone/iOS bị Apple chặn Fullscreen API cho DOM)
  useEffect(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return;

    const userAgent = navigator.userAgent || "";
    const isIPhone = /iPhone|iPod/.test(userAgent);
    const isIOS =
      isIPhone ||
      /iPad/.test(userAgent) ||
      (/Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1);

    const docEl = document.documentElement as any;
    const hasFullscreenSupport = Boolean(
      docEl.requestFullscreen ||
        docEl.webkitRequestFullscreen ||
        docEl.mozRequestFullScreen ||
        docEl.msRequestFullscreen
    );

    // Ẩn nút trên iPhone / iOS vì Apple không hỗ trợ requestFullscreen trên DOM
    if (!isIOS && hasFullscreenSupport) {
      setCanFullscreen(true);
    }
  }, []);

  // Nút tim mờ đi trong lúc cuộn để không che chữ, dừng lại thì rõ trở lại
  const [scrolling, setScrolling] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(timer);
      timer = setTimeout(() => setScrolling(false), 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  // Nút toàn màn hình chỉ hiện ở đầu trang, để không che nội dung khi đọc
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 160);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lắng nghe trạng thái Toàn màn hình
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (typeof document === "undefined") return;
      const isDocFullscreen = Boolean(
        document.fullscreenElement ||
          (document as any).webkitFullscreenElement ||
          (document as any).mozFullScreenElement ||
          (document as any).msFullscreenElement
      );
      setIsFullscreen(isDocFullscreen);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
      document.removeEventListener("MSFullscreenChange", handleFullscreenChange);
    };
  }, []);

  // Bật/tắt chế độ toàn màn hình
  const toggleFullScreen = () => {
    if (typeof document === "undefined") return;

    const doc = document as any;
    const docEl = document.documentElement as any;

    try {
      if (
        !doc.fullscreenElement &&
        !doc.webkitFullscreenElement &&
        !doc.mozFullScreenElement &&
        !doc.msFullscreenElement
      ) {
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
        } else if (docEl.mozRequestFullScreen) {
          docEl.mozRequestFullScreen();
        } else if (docEl.msRequestFullscreen) {
          docEl.msRequestFullscreen();
        }
      } else {
        if (doc.exitFullscreen) {
          doc.exitFullscreen().catch(() => {});
        } else if (doc.webkitExitFullscreen) {
          doc.webkitExitFullscreen();
        } else if (doc.mozCancelFullScreen) {
          doc.mozCancelFullScreen();
        } else if (doc.msExitFullscreen) {
          doc.msExitFullscreen();
        }
      }
    } catch {
      // Ignored
    }
  };

  // Load initial likes count from Google Sheet via /api/likes
  useEffect(() => {
    fetch("/api/likes")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.likes === "number" && data.likes >= 1024) {
          setLikes(data.likes);
        }
      })
      .catch((err) => console.warn("Lỗi tải lượt thả tim:", err));
  }, []);

  // Sync batched likes to server
  const syncLikesToServer = useCallback((count: number) => {
    fetch("/api/likes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.likes === "number") {
          setLikes((prev) => Math.max(prev, data.likes));
        }
      })
      .catch((err) => console.warn("Lỗi đồng bộ thả tim:", err));
  }, []);

  const likeBtnRef = useRef<HTMLButtonElement>(null);

  const handleLike = (e: React.MouseEvent) => {
    // 1. Instant local increment & optimistic feedback
    setLikes((prev) => prev + 1);
    pendingLikesRef.current += 1;

    // Elastic pop on like button
    if (likeBtnRef.current) {
      gsap.fromTo(
        likeBtnRef.current,
        { scale: 0.82 },
        { scale: 1, duration: 0.45, ease: "back.out(3)" }
      );
    }

    // 2. Spawn floating heart particle
    if (heartsPoolRef.current) {
      const heart = document.createElement("div");
      heart.className =
        "absolute pointer-events-none text-wedding-crimson drop-shadow-xs flex items-center justify-center";
      heart.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;

      const randomX = (Math.random() - 0.5) * 60;
      const randomScale = 0.8 + Math.random() * 0.6;
      const randomRotate = (Math.random() - 0.5) * 45;

      heartsPoolRef.current.appendChild(heart);

      gsap.fromTo(
        heart,
        {
          x: 0,
          y: 0,
          scale: 0.3,
          autoAlpha: 1,
          rotation: 0,
        },
        {
          x: randomX,
          y: -220 - Math.random() * 90,
          scale: randomScale,
          rotation: randomRotate,
          autoAlpha: 0,
          duration: 3,
          ease: "power2.out",
          onComplete: () => {
            heart.remove();
          },
        }
      );
    }

    // 3. Debounced batch sync to Google Sheet (sync 800ms after last tap)
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      const countToSend = pendingLikesRef.current;
      pendingLikesRef.current = 0;
      if (countToSend > 0) {
        syncLikesToServer(countToSend);
      }
    }, 800);
  };

  return (
    <div className="fixed bottom-5 right-3 sm:right-6 z-40 flex flex-col items-center gap-2.5">
      {/* Container for GSAP Floating Heart Particles */}
      <div
        ref={heartsPoolRef}
        className="absolute bottom-12 right-2 pointer-events-none overflow-visible w-8 h-8"
      />

      {/* Nút bật/tắt toàn màn hình (chỉ hiển thị trên thiết bị hỗ trợ, ẩn trên iPhone/iOS) */}
      {canFullscreen && atTop && (
        <button
          type="button"
          onClick={toggleFullScreen}
          title={isFullscreen ? "Thu nhỏ màn hình" : "Xem toàn màn hình (Ẩn thanh URL)"}
          className="fixed top-3 right-[64px] w-11 h-11 rounded-full bg-white text-wedding-royalwine border border-wedding-softpink shadow-soft flex items-center justify-center motion-safe:transition-transform duration-200 motion-safe:hover:scale-105 active:scale-95 hover:bg-wedding-bg focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          aria-label="Chuyển chế độ toàn màn hình"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4 text-wedding-royalwine" />
          ) : (
            <Maximize2 className="w-4 h-4 text-wedding-royalwine" />
          )}
        </button>
      )}

      {/* Heart Reaction with Badge */}
      <div className={`transition-opacity duration-500 ${scrolling ? "opacity-35" : "opacity-100"}`}>
      <button
        type="button"
        ref={likeBtnRef}
        onClick={handleLike}
        title="Thả tim chúc phúc"
        aria-label={`Thả tim chúc phúc, đã có ${likes} lượt`}
        className="relative w-12 h-12 rounded-full bg-white text-wedding-burgundy border border-wedding-softpink shadow-soft flex items-center justify-center motion-safe:transition-transform duration-300 active:scale-95 cursor-pointer"
      >
        <Heart className="w-[22px] h-[22px] fill-current" />

        {/* Counter Pill */}
        <span className="absolute -top-1.5 -left-1.5 bg-wedding-burgundy text-[11px] leading-none text-white font-semibold px-1.5 py-1 rounded-full">
          {likes}
        </span>
      </button>
      </div>
    </div>
  );
}
