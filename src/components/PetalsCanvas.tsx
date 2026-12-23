"use client";

import { useEffect, useRef } from "react";

/** Cánh hoa lụa rơi chậm trên toàn khung hình, vừa rơi vừa lật mặt; cánh xa nhỏ, mờ và chậm hơn cánh gần */
export default function PetalsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tones = [["#f3d3ce", "#dc9f9f"], ["#f8e2db", "#e6b4ae"], ["#edc3bf", "#cf8d90"]];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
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
      x: rnd(0, w), y: rnd(-h * 0.1, h), s: 6 + z * 10, vy: 14 + z * 20, a: 0.4 + z * 0.35, sway: rnd(14, 34), p: rnd(0, 6.28), r: rnd(0, 6.28), vr: rnd(-0.35, 0.35), t: tones[Math.floor(rnd(0, 3))],
    }));

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of petals) {
        f.y += f.vy * dt;
        f.p += dt * 0.55;
        f.r += f.vr * dt;
        if (f.y > h + 30) {
          f.y = -30;
          f.x = rnd(0, w);
        }
        ctx.save();
        ctx.translate(f.x + Math.sin(f.p) * f.sway, f.y);
        ctx.rotate(f.r + Math.sin(f.p) * 0.5);
        ctx.scale(0.35 + 0.65 * Math.abs(Math.cos(f.p * 0.9)), 1);
        const g = ctx.createLinearGradient(0, -f.s, 0, f.s);
        g.addColorStop(0, f.t[0]);
        g.addColorStop(1, f.t[1]);
        ctx.fillStyle = g;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.moveTo(0, f.s);
        ctx.bezierCurveTo(-f.s * 1.05, f.s * 0.25, -f.s * 0.75, -f.s, -f.s * 0.08, -f.s * 0.78);
        ctx.bezierCurveTo(f.s * 0.6, -f.s * 1.1, f.s * 1.05, f.s * 0.2, 0, f.s);
        ctx.fill();
        ctx.restore();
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
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-30" />;
}
