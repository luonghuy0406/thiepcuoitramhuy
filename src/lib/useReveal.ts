"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Một nhịp chuyển động chung cho cả thiệp, khai báo ngay trên thẻ:
 *   data-r="up"     trồi nhẹ lên           data-r="write"  chữ hiện dần như đang viết
 *   data-r="draw"   vẽ ra từ giữa          data-r="photo"  ảnh hé mở từ dưới lên
 *   data-r="pop"    nở ra                  data-r="trace"  viền chạy từ chân lên đỉnh
 *   data-r="dealL"/"dealR"  ảnh lấy liền được thả xuống
 *   data-d="0.3"    trễ (giây)             data-px="8"     trôi chậm theo cuộn (± % chiều cao)
 */
const cut = (t: number, x1: number, b: number, x2: number, round = "") => {
  const v = (n: number) => `calc(${n}% * (1 - var(--k)))`;
  return `inset(${v(t)} ${v(x1)} ${v(b)} ${v(x2)}${round})`;
};
// Khung cắt tính theo biến --k (0 kín, 1 mở hết), nên trình duyệt nào cũng mở đều hai bên
const FROM: Record<string, [gsap.TweenVars, gsap.TweenVars]> = {
  up: [{ y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.5, ease: "power3.out" }],
  write: [
    { "--k": 0, clipPath: "inset(-30% calc(100% - 110% * var(--k)) -40% -6%)" },
    { "--k": 1, duration: 2.4, ease: "power1.inOut" },
  ],
  draw: [{ "--k": 0, clipPath: cut(0, 50, 0, 50), autoAlpha: 0 }, { "--k": 1, autoAlpha: 1, duration: 2.2, ease: "power2.inOut" }],
  photo: [
    { "--k": 0, clipPath: cut(14, 9, 14, 9, " round 24px"), y: 46, autoAlpha: 0 },
    { "--k": 1, y: 0, autoAlpha: 1, duration: 2, ease: "power3.out" },
  ],
  trace: [{ "--k": 0, clipPath: "inset(calc(100% * (1 - var(--k))) -2px -2px -2px)" }, { "--k": 1, duration: 3, ease: "power2.inOut" }],
  // ảnh lấy liền được thả xuống bàn, xoay về đúng chỗ
  dealL: [
    { x: -130, y: 150, rotation: -34, rotationY: 55, transformPerspective: 900, autoAlpha: 0 },
    { x: 0, y: 0, rotation: 0, rotationY: 0, autoAlpha: 1, duration: 2.1, ease: "power3.out" },
  ],
  dealR: [
    { x: 130, y: 190, rotation: 34, rotationY: -55, transformPerspective: 900, autoAlpha: 0 },
    { x: 0, y: 0, rotation: 0, rotationY: 0, autoAlpha: 1, duration: 2.1, ease: "power3.out" },
  ],
  pop: [{ scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.4, ease: "back.out(1.5)" }],
};

export function useReveal(root: RefObject<HTMLElement | null>, ready = true) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = Array.from(el.querySelectorAll<HTMLElement>("[data-r]"));
      items.forEach((n) => gsap.set(n, FROM[n.dataset.r!][0]));
      if (!ready) return;

      const played = new Set<HTMLElement>();
      const check = () => {
        const line = window.innerHeight * (window.scrollY < 10 ? 1 : 0.9);
        items.forEach((n) => {
          if (played.has(n) || n.getBoundingClientRect().top > line) return;
          played.add(n);
          gsap.to(n, { ...FROM[n.dataset.r!][1], delay: Number(n.dataset.d ?? 0), clearProps: "transform,clipPath,opacity,visibility" });
        });
        if (played.size === items.length) window.removeEventListener("scroll", check);
      };
      check();
      window.addEventListener("scroll", check, { passive: true });
      window.addEventListener("resize", check);

      el.querySelectorAll<HTMLElement>("[data-px]").forEach((n) => {
        const k = Number(n.dataset.px);
        gsap.fromTo(n, { yPercent: -k }, { yPercent: k, ease: "none", scrollTrigger: { trigger: n.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
      return () => {
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      };
    }, el);
    return () => mm.revert();
  }, [root, ready]);
}
