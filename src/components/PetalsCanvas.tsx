"use client";

import { useEffect, useRef } from "react";

/** Tung một nắm cánh hoa từ điểm (x, y) trên màn hình */
export const tossPetals = (x: number, y: number, n = 24) =>
  window.dispatchEvent(new CustomEvent("petals", { detail: { x, y, n } }));

/** Cánh hoa lụa rơi chậm trên toàn khung hình, vừa rơi vừa lật mặt; cánh xa nhỏ, mờ và chậm hơn cánh gần */
export default function PetalsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tones = [["#f3d3ce", "#dc9f9f"], ["#f8e2db", "#e6b4ae"], ["#edc3bf", "#cf8d90"]];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const sprites = tones.map(([top, bottom]) => {
      const c = document.createElement("canvas");
      c.width = c.height = 80;
      const g = c.getContext("2d")!;
      const s = 34;
      g.translate(40, 40);
      const fill = g.createLinearGradient(0, -s, 0, s);
      fill.addColorStop(0, top);
      fill.addColorStop(1, bottom);
      g.fillStyle = fill;
      g.moveTo(0, s);
      g.bezierCurveTo(-s * 1.05, s * 0.25, -s * 0.75, -s, -s * 0.08, -s * 0.78);
      g.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.05, s * 0.2, 0, s);
      g.fill();
      return c;
    });
    const tone = () => sprites[Math.floor(rnd(0, 3))];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    // số cánh theo bề rộng: khoảng 16 trên điện thoại, tối đa 40 trên màn hình lớn
    const count = Math.round(Math.min(40, 10 + w / 65));
    const petals = Array.from({ length: count }, (_, i) => i / count).map((z) => ({
      x: rnd(0, w), y: rnd(-h * 0.1, h), s: 6 + z * 10, vy: 14 + z * 20, a: 0.4 + z * 0.35, sway: rnd(14, 34), p: rnd(0, 6.28), r: rnd(0, 6.28), vr: rnd(-0.35, 0.35), t: tone(),
    }));

    let burst: { x: number; y: number; vx: number; vy: number; s: number; r: number; p: number; life: number; t: HTMLCanvasElement }[] = [];
    const toss = (e: Event) => {
      const { x, y, n } = (e as CustomEvent<{ x: number; y: number; n: number }>).detail;
      for (let i = 0; i < n && burst.length < 90; i++) {
        const a = rnd(0, 6.28);
        const v = rnd(40, 250);
        burst.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, s: rnd(6, 15), r: rnd(0, 6.28), p: rnd(0, 6.28), life: rnd(4, 6.5), t: tone() });
      }
    };
    window.addEventListener("petals", toss);

    const petal = (x: number, y: number, s: number, r: number, p: number, alpha: number, t: HTMLCanvasElement) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(r + Math.sin(p) * 0.5);
      ctx.scale(0.35 + 0.65 * Math.abs(Math.cos(p * 0.9)), 1);
      ctx.globalAlpha = alpha;
      const d = s * 1.176; // 40/34: nửa cạnh ảnh vẽ sẵn
      ctx.drawImage(t, -d, -d, d * 2, d * 2);
      ctx.restore();
    };

    let lastY = window.scrollY;
    let wind = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      // cuộn trang tạo gió: cánh gần bị cuốn theo nhiều hơn cánh xa
      const moved = Math.max(-120, Math.min(120, window.scrollY - lastY));
      lastY = window.scrollY;
      wind += (moved - wind) * 0.12;
      for (const f of petals) {
        f.y += f.vy * dt - wind * f.a * 0.55;
        f.p += dt * 0.55 + Math.abs(wind) * 0.004;
        f.r += f.vr * dt + wind * 0.0025;
        if (f.y > h + 30) {
          f.y = -30;
          f.x = rnd(0, w);
        } else if (f.y < -40) {
          f.y = h + 25;
          f.x = rnd(0, w);
        }
        petal(f.x + Math.sin(f.p) * f.sway, f.y, f.s, f.r, f.p, f.a, f.t);
      }
      burst = burst.filter((b) => (b.life -= dt) > 0 && b.y < h + 40);
      for (const b of burst) {
        const drag = Math.exp(-dt * 1.5);
        b.vx *= drag;
        b.vy = b.vy * drag + 62 * dt;
        b.p += dt * 1.1;
        b.x += (b.vx + Math.sin(b.p) * 18) * dt;
        b.y += b.vy * dt - wind * 0.4;
        b.r += dt * 0.5;
        petal(b.x, b.y, b.s, b.r, b.p, 0.85 * Math.min(1, b.life / 1.5), b.t);
      }
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    run();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("petals", toss);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-30" />;
}
