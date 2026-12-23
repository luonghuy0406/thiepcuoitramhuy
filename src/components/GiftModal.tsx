"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Copy, Check, X } from "lucide-react";
import { weddingData } from "@/data/wedding-data";

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSide?: "bride" | "groom";
}

export default function GiftModal({
  isOpen,
  onClose,
  defaultSide = "bride",
}: GiftModalProps) {
  const [activeSide, setActiveSide] = useState<"bride" | "groom">(defaultSide);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Sync defaultSide when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveSide(defaultSide);
    }
  }, [isOpen, defaultSide]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = (acc: string, type: string) => {
    navigator.clipboard.writeText(acc);
    setCopiedAccount(type);
    setTimeout(() => setCopiedAccount(null), 2500);
  };

  const isBride = activeSide === "bride";
  const person = isBride ? weddingData.bride : weddingData.groom;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] bg-[#2c1418]/70 flex items-center justify-center p-4"
    >
      <div className="max-w-[360px] w-full bg-wedding-parchment rounded-3xl p-5 pt-3 shadow-soft border border-wedding-softpink/60 relative text-center motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-1.5 right-1.5 p-3 rounded-full text-wedding-subtext hover:text-wedding-burgundy hover:bg-wedding-bg active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed motion-safe:transition-colors duration-150 cursor-pointer"
          aria-label="Đóng"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Switch Tabs between Bride & Groom */}
        <div className="flex justify-center p-1 bg-wedding-bg rounded-xl mb-4 border border-wedding-softpink mt-8">
          <button
            type="button"
            onClick={() => setActiveSide("bride")}
            className={`flex-1 min-h-[42px] text-[15px] font-medium rounded-lg motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              isBride
                ? "bg-wedding-burgundy text-white shadow-xs font-semibold"
                : "text-wedding-subtext hover:text-wedding-burgundy"
            }`}
          >
            Cô dâu {weddingData.bride.shortName}
          </button>
          <button
            type="button"
            onClick={() => setActiveSide("groom")}
            className={`flex-1 min-h-[42px] text-[15px] font-medium rounded-lg motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              !isBride
                ? "bg-wedding-burgundy text-white shadow-xs font-semibold"
                : "text-wedding-subtext hover:text-wedding-burgundy"
            }`}
          >
            Chú rể {weddingData.groom.shortName}
          </button>
        </div>

        {/* Title */}
        <div className="mt-2 mb-1">
          <span className="text-[15px] font-serif-luxury text-wedding-burgundy font-medium block">
            {isBride ? "Mừng Cưới Cô Dâu" : "Mừng Cưới Chú Rể"}
          </span>
          <h4 className="text-lg font-serif-luxury font-bold text-wedding-ink mt-0.5">
            {person.shortName}
          </h4>
        </div>

        {/* QR Code Container */}
        <div className="relative w-52 sm:w-56 aspect-[540/660] mx-auto my-3 p-1.5 bg-white rounded-2xl shadow-xs">
          <Image
            src={person.qrCode}
            alt={`Mã QR ${person.shortName}`}
            fill
            className="object-contain rounded-xl"
            priority
          />
        </div>

        {/* Copy Account Number Button */}
        <button
          type="button"
          onClick={() => handleCopy(person.accountNumber, activeSide)}
          className="btn btn-satin w-full mb-3"
        >
          {copiedAccount === activeSide ? (
            <>
              <Check className="w-4 h-4 flex-shrink-0" />
              <span className="font-semibold whitespace-nowrap">
                Đã sao chép STK
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="whitespace-nowrap">
                Sao chép STK: <span className="font-mono font-semibold">{person.accountNumber}</span>
              </span>
            </>
          )}
        </button>

        <p className="text-sm text-wedding-subtext leading-relaxed">
          Quét mã QR qua ứng dụng ngân hàng hoặc ví điện tử bất kỳ
        </p>
      </div>
    </div>,
    document.body
  );
}
