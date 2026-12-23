"use client";

import React, { useEffect, useState } from "react";
import {
  CalendarHeart,
  CalendarPlus,
  Download,
  Apple,
  X,
  Bell,
  Check,
  MapPin,
  Clock,
  Sparkles,
  Smartphone,
  Laptop,
} from "lucide-react";
import {
  weddingCalendarEvent,
  generateGoogleCalendarUrl,
  downloadICSFile,
  detectDevice,
  DeviceType,
} from "@/data/calendar-event";

interface AddToCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddToCalendarModal({
  isOpen,
  onClose,
}: AddToCalendarModalProps) {
  const [device, setDevice] = useState<DeviceType>("other");
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [showAllOptions, setShowAllOptions] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDevice(detectDevice());
    }
  }, []);

  // Khóa scroll trang khi mở popup/bottom sheet
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (typeof window !== "undefined") {
        setDevice(detectDevice());
      }
    } else {
      document.body.style.overflow = "";
      setActionFeedback(null);
      setShowAllOptions(false);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Đóng bằng phím ESC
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

  // Xử lý tải lại / mở Apple Calendar
  const handleAppleCalendar = () => {
    downloadICSFile(weddingCalendarEvent);
    setActionFeedback("apple");
    setTimeout(() => setActionFeedback(null), 3000);
  };

  // Xử lý mở Google Calendar trực tiếp
  const handleGoogleCalendar = () => {
    const url = generateGoogleCalendarUrl(weddingCalendarEvent);
    window.open(url, "_blank", "noopener,noreferrer");
    setActionFeedback("google");
    setTimeout(() => setActionFeedback(null), 3000);
  };

  // Xử lý tải lại file .ics chuẩn
  const handleDownloadICS = () => {
    downloadICSFile(weddingCalendarEvent);
    setActionFeedback("ics");
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const isIPhone = device === "ios";
  const isAndroid = device === "android";
  const isMac = device === "mac";
  const isWindows = device === "windows";

  // Ẩn/hiển thị tùy chọn phù hợp theo từng thiết bị:
  // - Trên iPhone (iOS): Chỉ hiện Apple Calendar (ẩn Google & Android)
  // - Trên Android: Chỉ hiện Google Calendar & Lịch Android (ẩn Apple Calendar)
  // - Trên Mac: Hiện Apple Calendar & Google Calendar
  // - Trên Windows / Other: Hiện Google Calendar & Tải file .ics
  const showApple = showAllOptions || isIPhone || isMac;
  const showGoogle = showAllOptions || isAndroid || isMac || isWindows || device === "other";
  const showICS = showAllOptions || isAndroid || isWindows || device === "other";

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4 motion-safe:animate-in motion-safe:fade-in duration-200"
    >
      <div className="w-full sm:max-w-[420px] bg-wedding-parchment rounded-t-[28px] sm:rounded-3xl p-5 pt-4 pb-6 sm:p-6 shadow-lg border border-wedding-softpink/60 relative text-left motion-safe:animate-in motion-safe:slide-in-from-bottom-6 sm:motion-safe:zoom-in-95 duration-250">
        {/* Mobile Pull Handle Indicator */}
        <div className="w-10 h-1 bg-wedding-burgundy/20 rounded-full mx-auto mb-3 sm:hidden" />

        {/* Nút đóng góc phải */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-wedding-subtext hover:text-wedding-burgundy hover:bg-wedding-bg active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed motion-safe:transition-colors duration-150 cursor-pointer"
          aria-label="Đóng popup"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header: Tiêu đề trang nhã */}
        <div className="text-center mb-3 pr-6 sm:pr-0">
          <div className="flex items-center justify-center gap-1.5 mb-1 text-wedding-burgundy">
            <span className="h-[1px] w-6 bg-wedding-burgundy/30" />
            <span className="font-serif-luxury text-xs text-wedding-burgundy font-medium">
              Lưu Ngày Cưới
            </span>
            <span className="h-[1px] w-6 bg-wedding-burgundy/30" />
          </div>

          <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-wedding-royalwine">
            Đã Lưu Ngày Cưới Vào Lịch
          </h3>

          <p className="font-serif-luxury italic text-xs text-wedding-burgundy/80 mt-0.5">
            {weddingCalendarEvent.coupleNames} · 15.12.2026
          </p>
        </div>

        {/* Device Detection Status Pill */}
        <div className="bg-wedding-bg rounded-2xl p-3 mb-3 border border-wedding-softpink/40 text-xs text-wedding-ink">
          <div className="flex items-center gap-2 text-wedding-royalwine font-semibold mb-1">
            <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              {isIPhone && "Nhận diện iPhone · Lịch Apple"}
              {isMac && "Nhận diện Mac · Apple Calendar"}
              {isAndroid && "Nhận diện thiết bị Android"}
              {!isIPhone && !isMac && !isAndroid && "Đã tạo file lịch cưới .ics"}
            </span>
          </div>

          <p className="text-[11px] text-wedding-subtext leading-relaxed">
            {isIPhone &&
              "File lịch đã được gửi tới máy. Nếu màn hình Lịch Apple chưa tự mở, bạn có thể nhấn nút Lịch Apple bên dưới để mở lại nhé!"}
            {isMac &&
              "File lịch đã được tải xuống để mở trên Apple Calendar hoặc Google Calendar."}
            {isAndroid &&
              "File lịch .ics đã được tải xuống máy. Bạn hãy chạm vào thông báo tải về để thêm vào ứng dụng Lịch (hoặc bấm Google Calendar bên dưới)."}
            {!isIPhone &&
              !isMac &&
              !isAndroid &&
              "File .ics đã được tải về máy tính để mở bằng Outlook hoặc ứng dụng Lịch của bạn."}
          </p>
        </div>

        {/* Event Quick Info Card */}
        <div className="bg-wedding-bg rounded-2xl p-3 mb-3.5 border border-wedding-softpink/40 text-xs text-wedding-ink space-y-1.5">
          <div className="flex items-center gap-2 text-wedding-royalwine font-medium">
            <Clock className="w-3.5 h-3.5 text-wedding-burgundy flex-shrink-0" />
            <span>10:30 Thứ Ba · Ngày 15 Tháng 12, 2026</span>
          </div>
          <div className="flex items-start gap-2 text-wedding-subtext">
            <MapPin className="w-3.5 h-3.5 text-wedding-burgundy flex-shrink-0 mt-0.5" />
            <span className="leading-snug">{weddingCalendarEvent.location}</span>
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-wedding-softpink/40 text-[11px] text-wedding-royalwine">
            <Bell className="w-3 h-3 text-wedding-burgundy flex-shrink-0" />
            <span>Tự động đặt chuông nhắc trước 1 ngày (14.12.2026)</span>
          </div>
        </div>

        {/* Options List */}
        <div className="space-y-2">
          {/* 1. Apple Calendar (Chỉ hiển thị cho iPhone / Mac) */}
          {showApple && (
            <button
              type="button"
              onClick={handleAppleCalendar}
              className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border motion-safe:transition-colors duration-150 shadow-xs hover:shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-left bg-wedding-bg border-wedding-burgundy/40"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-wedding-ink flex-shrink-0 border border-wedding-softpink/30">
                  <Apple className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-xs sm:text-[13px] text-wedding-ink">
                    {isIPhone ? "Apple Calendar (Lịch iPhone)" : "Apple Calendar"}
                  </div>
                  <div className="text-[10px] text-wedding-subtext">
                    {isIPhone ? "Chạm để mở và lưu vào Lịch iPhone" : "Dành cho macOS & iOS"}
                  </div>
                </div>
              </div>

              {actionFeedback === "apple" ? (
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-md whitespace-nowrap">
                  <Check className="w-3 h-3" />
                  Đang mở
                </span>
              ) : (
                <span className="text-[11px] font-medium text-wedding-burgundy bg-white px-2 py-0.5 rounded-md border border-wedding-softpink/40 whitespace-nowrap">
                  {isIPhone ? "Mở lịch" : "Mở lại"}
                </span>
              )}
            </button>
          )}

          {/* 2. Google Calendar (Chỉ hiển thị cho Android, Desktop, Mac) */}
          {showGoogle && (
            <button
              type="button"
              onClick={handleGoogleCalendar}
              className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border motion-safe:transition-colors duration-150 shadow-xs hover:shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-left ${
                isAndroid
                  ? "bg-wedding-bg border-wedding-burgundy/40"
                  : "bg-white border-wedding-softpink/60 hover:border-wedding-burgundy"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-wedding-bg flex items-center justify-center text-wedding-royalwine flex-shrink-0 border border-wedding-softpink/30">
                  <CalendarPlus className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-xs sm:text-[13px] text-wedding-ink">
                    Google Calendar
                  </div>
                  <div className="text-[10px] text-wedding-subtext whitespace-nowrap">
                    Đồng bộ Google
                  </div>
                </div>
              </div>

              <span className="text-[11px] font-medium text-wedding-burgundy bg-wedding-bg px-2 py-0.5 rounded-md border border-wedding-softpink/40 whitespace-nowrap">
                Mở link
              </span>
            </button>
          )}

          {/* 3. Tải file .ics (Chỉ hiển thị cho Android, Windows, Desktop) */}
          {showICS && (
            <button
              type="button"
              onClick={handleDownloadICS}
              className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-white border border-wedding-softpink/60 hover:border-wedding-burgundy motion-safe:transition-colors duration-150 shadow-xs hover:shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-wedding-bg flex items-center justify-center text-wedding-royalwine flex-shrink-0 border border-wedding-softpink/30">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-xs sm:text-[13px] text-wedding-ink">
                    {isAndroid ? "Lịch hệ thống Android (.ics)" : "Tải file Lịch (.ics)"}
                  </div>
                  <div className="text-[10px] text-wedding-subtext">
                    {isAndroid ? "Lưu vào Lịch máy / Samsung" : "Dành cho Outlook & Desktop"}
                  </div>
                </div>
              </div>

              {actionFeedback === "ics" ? (
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-md whitespace-nowrap">
                  <Check className="w-3 h-3" />
                  Đã tải
                </span>
              ) : (
                <span className="text-[11px] font-medium text-wedding-burgundy bg-wedding-bg px-2 py-0.5 rounded-md border border-wedding-softpink/40 whitespace-nowrap">
                  Tải lại
                </span>
              )}
            </button>
          )}
        </div>

        {/* Nút xem thêm tùy chọn lịch khác nếu muốn */}
        {!showAllOptions && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllOptions(true)}
              className="text-[11px] text-wedding-burgundy/80 hover:text-wedding-royalwine underline motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Tùy chọn lịch khác
            </button>
          </div>
        )}

        {/* Action Button: Xong */}
        <div className="mt-3.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-wedding-royalwine hover:bg-wedding-darkred text-white text-xs font-serif-luxury font-medium py-2.5 rounded-full shadow-md motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
