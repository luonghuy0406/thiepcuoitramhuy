"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { weddingData } from "@/data/wedding-data";

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export default function AudioPlayer({ autoPlayTrigger }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlayTrigger && !hasInteracted && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {
          // Browser prevented autoplay without prior gesture
        });
    }
  }, [autoPlayTrigger, hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((e) => console.log("Audio play error:", e));
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 pointer-events-auto">
      <audio
        ref={audioRef}
        src="/audio/wedding-music.mp3"
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={togglePlay}
        title={isPlaying ? "Tạm dừng nhạc" : `Bật nhạc (${weddingData.music.title})`}
        className={`w-10 h-10 rounded-full flex items-center justify-center motion-safe:transition-colors duration-200 shadow-md border border-wedding-softpink/60 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
          isPlaying
            ? "bg-wedding-burgundy text-white motion-safe:scale-105"
            : "bg-white text-wedding-burgundy hover:bg-wedding-bg"
        }`}
      >
        <div
          className={`w-7 h-7 rounded-full flex items-center justify-center ${
            isPlaying ? "motion-safe:animate-spin-slow" : ""
          }`}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-white" />
          ) : (
            <VolumeX className="w-4 h-4 text-wedding-burgundy" />
          )}
        </div>
      </button>
    </div>
  );
}
