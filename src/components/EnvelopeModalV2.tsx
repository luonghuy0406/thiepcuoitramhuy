"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

interface EnvelopeModalProps {
  onStart?: () => void;
  onReveal?: () => void;
  onOpened: () => void;
}

const VERTEX_SHADER_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uScale;
uniform vec2 uOffset;

void main() {
  vec2 uv = (vUv - uOffset) / uScale;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 col = texture2D(uTex, vec2(uv.x * 0.5, uv.y)).rgb;
  float a = texture2D(uTex, vec2(uv.x * 0.5 + 0.5, uv.y)).r;
  gl_FragColor = vec4(col, a);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function EnvelopeModalV2({ onStart, onReveal, onOpened }: EnvelopeModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const isSkippedRef = useRef(false);
  const hasRevealedRef = useRef(false);
  const animationFrameIdRef = useRef<number>(0);

  const triggerFadeOut = () => {
    if (isSkippedRef.current) return;
    isSkippedRef.current = true;

    cancelAnimationFrame(animationFrameIdRef.current);
    if (!hasRevealedRef.current) {
      hasRevealedRef.current = true;
      onReveal?.();
    }

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 1.3,
        ease: "sine.inOut",
        onComplete: () => {
          setIsRemoved(true);
          onOpened();
        },
      });
    } else {
      setIsRemoved(true);
      onOpened();
    }
  };

  // vòng vẽ luôn gọi bản mới nhất của hai hàm này
  const finishRef = useRef(triggerFadeOut);
  const onRevealRef = useRef(onReveal);
  useEffect(() => {
    finishRef.current = triggerFadeOut;
    onRevealRef.current = onReveal;
  });

  const handleOpen = () => {
    if (isPlaying) {
      // Tap again to fast skip
      triggerFadeOut();
      return;
    }

    setIsPlaying(true);
    onStart?.();

    // Dòng chữ tan đi, rồi nơ mới rơi
    gsap.to(captionRef.current, { opacity: 0, y: 8, duration: 0.7, ease: "power1.out" });
    gsap.to(posterRef.current, { opacity: 0, duration: 0.4, ease: "power1.out" });
    // Nền ngà phía sau tan khi hai cánh bắt đầu hé
    gsap.to(backdropRef.current, { opacity: 0, duration: 1.1, delay: 1.9, ease: "sine.inOut" });

    // 4. Play the gatefold opening video
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 0.85; // mở chậm, khoan thai
      video.play().catch((err) => {
        console.warn("Video playback error, skipping to site:", err);
        triggerFadeOut();
      });
    }
  };

  // WebGL Video Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });
    if (!gl) return;

    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Quad geometry (two triangles)
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosLoc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    // Video Texture
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

    const uScaleLoc = gl.getUniformLocation(program, "uScale");
    const uOffsetLoc = gl.getUniformLocation(program, "uOffset");

    const aspect = 608 / 1080; // Single frame aspect ratio

    // Cao vừa khít màn hình; chỉ tính lại khi đổi cỡ
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const scaleX = aspect / ((canvas.clientWidth || 1) / (canvas.clientHeight || 1));
      gl.uniform2f(uScaleLoc, scaleX, 1);
      gl.uniform2f(uOffsetLoc, (1 - scaleX) / 2, 0);
      paint();
    };

    const paint = () => {
      if (video.readyState < 2 || !video.videoWidth) return;
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      } catch {
        return; // Safari đôi khi chưa kịp đưa khung hình, chờ khung sau
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // Một vòng vẽ duy nhất, chỉ chạy khi video đang phát và chỉ vẽ khi có khung hình mới
    let lastTime = -1;
    const loop = () => {
      animationFrameIdRef.current = requestAnimationFrame(loop);
      const t = video.currentTime;
      if (t === lastTime) return;
      lastTime = t;
      paint();
      if (t >= 2.7 && !hasRevealedRef.current) {
        hasRevealedRef.current = true;
        onRevealRef.current?.();
      }
      if (t >= 4.3) finishRef.current();
    };
    const start = () => {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = requestAnimationFrame(loop);
    };
    const end = () => finishRef.current();

    fit();
    video.addEventListener("loadeddata", paint);
    video.addEventListener("playing", start);
    video.addEventListener("ended", end);
    window.addEventListener("resize", fit);

    return () => {
      cancelAnimationFrame(animationFrameIdRef.current);
      video.removeEventListener("loadeddata", paint);
      video.removeEventListener("playing", start);
      video.removeEventListener("ended", end);
      window.removeEventListener("resize", fit);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (isRemoved) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleOpen}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
    >
      {/* Ambient Backdrop (Fades out when doors swing open to reveal site) */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-wedding-parchment pointer-events-none"
      />

      {/* Hidden native video source (Alpha-packed H.264 MP4: left RGB, right Alpha mask) */}
      <video
        ref={videoRef}
        src="/assets/envelope-video.mp4"
        poster="/assets/envelope-poster.jpg"
        playsInline
        muted
        preload="auto"
        className="hidden"
      />

      {/* ============================================================== */}
      {/* 1. POSTER PLACEHOLDER (Hiển thị tức thì 0s trước khi video tải) */}
      {/* ============================================================== */}
      <div
        ref={posterRef}
        className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
      >
        <div className="relative h-full aspect-[608/1080] flex-shrink-0">
          <img
            src="/assets/envelope-poster.jpg"
            alt="Bìa thiệp cưới"
            className="w-full h-full object-cover pointer-events-none select-none"
            loading="eager"
            decoding="sync"
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. WEBGL CANVAS (Hiển thị video mở 2 cánh & nơ với Alpha thật) */}
      {/* ============================================================== */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-20 pointer-events-none"
      />

      {/* ============================================================== */}
      {/* 2. PROMPT: CHẠM ĐỂ MỞ THIỆP (Bottom)                           */}
      {/* ============================================================== */}
      <div
        ref={captionRef}
        className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center"
      >
        <button type="button" className="open-hint pointer-events-auto">Chạm để mở thiệp</button>
      </div>
    </div>
  );
}
