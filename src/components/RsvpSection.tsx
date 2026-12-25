"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, HeartHandshake, Loader2, Gift } from "lucide-react";
import GiftModal from "@/components/GiftModal";
import { useReveal } from "@/lib/useReveal";
import SectionDivider from "@/components/SectionDivider";

interface Wish {
  name: string;
  side: string;
  wishes: string;
  date: string;
  attending?: string;
}

export default function RsvpSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  const [activeTab, setActiveTab] = useState<"form" | "wishes">("form");
  const [name, setName] = useState("");
  const [attending, setAttending] = useState("yes");
  const [guestSide, setGuestSide] = useState("bride");
  const [guestCount, setGuestCount] = useState("1");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);

  // Live wishes fetched from Google Sheet
  const [wishesList, setWishesList] = useState<Wish[]>([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(true);

  // Fetch live wishes directly from Google Sheet via /api/rsvp
  const fetchWishes = useCallback(async () => {
    try {
      const res = await fetch("/api/rsvp", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setWishesList(json.data);
      }
    } catch (err) {
      console.warn("Lỗi đồng bộ lời chúc từ Google Sheet:", err);
    } finally {
      setIsLoadingWishes(false);
    }
  }, []);

  useEffect(() => {
    // Initial load from Google Sheet
    fetchWishes();
  }, [fetchWishes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);

    setError("");

    const newWish: Wish = {
      name: name.trim(),
      side:
        guestSide === "bride"
          ? "Nhà Gái"
          : guestSide === "groom"
          ? "Nhà Trai"
          : "Bạn Cả Hai",
      wishes:
        message.trim() ||
        (attending === "yes"
          ? "Chúc hai bạn mãi mãi hạnh phúc trọn vẹn!"
          : "Gửi ngàn lời chúc phúc tốt đẹp nhất đến tân lang tân nương!"),
      date: "Vừa xong",
      attending: attending === "yes" ? "Tham dự" : "Gửi lời chúc",
    };

    // Save to Google Sheet via backend API
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guestSide,
          guestCount,
          message: message.trim(),
        }),
      });

      const result = await res.json();
      if (!result.success || result.savedToSheet === false) throw new Error(result.message);

      setWishesList((prev) => [newWish, ...prev]);
      setIsSubmitted(true);
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
      confetti({
        particleCount: 60,
        spread: 75,
        gravity: 0.6,
        ticks: 320,
        origin: { y: 0.7 },
        colors: ["#e7b9b5", "#d99a9a", "#f3dfd6", "#c9a878"],
        disableForReducedMotion: true,
      });
      setTimeout(fetchWishes, 1500);
    } catch (err) {
      console.warn("Lỗi gửi xác nhận tham dự:", err);
      setError("Chưa gửi được. Bạn kiểm tra mạng rồi bấm gửi lại giúp chúng mình nhé.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="rsvp-section"
      className="w-full px-4 pt-12 pb-4 relative z-10 text-center overflow-visible"
    >
      {/* Top Section Divider */}
      <SectionDivider variant={2} className="mb-8" />

      <div className="w-full max-w-[460px] mx-auto">
        <h3 data-r="write" className="text-[min(10.4vw,46px)] whitespace-nowrap leading-tight font-script text-wedding-royalwine mb-1">
          Xác Nhận Tham Dự
        </h3>
        <p data-r="up" className="text-[15px] leading-relaxed text-wedding-subtext mb-5 max-w-xs mx-auto">
          Sự hiện diện của bạn là niềm vinh dự cho gia đình chúng mình
        </p>

        {/* Tab Switcher: Gửi Lời Chúc vs Sổ Lưu Bút */}
        <div className="flex items-center justify-center gap-1 mb-4 p-1 rounded-full bg-white/70 border border-wedding-softpink max-w-[340px] mx-auto">
          <button
            type="button"
            onClick={() => setActiveTab("form")}
            className={`flex-1 min-h-[42px] px-3 rounded-full text-[15px] font-serif-luxury font-medium motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              activeTab === "form"
                ? "bg-wedding-burgundy text-white shadow-xs font-semibold"
                : "text-wedding-subtext hover:text-wedding-burgundy"
            }`}
          >
            Gửi Lời Chúc
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("wishes")}
            className={`flex-1 min-h-[42px] px-3 rounded-full text-[15px] font-serif-luxury font-medium motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              activeTab === "wishes"
                ? "bg-wedding-burgundy text-white shadow-xs font-semibold"
                : "text-wedding-subtext hover:text-wedding-burgundy"
            }`}
          >
            Sổ Lưu Bút ({wishesList.length})
          </button>
        </div>

        {/* TAB 1: RSVP FORM */}
        {activeTab === "form" && (
          <form
            onSubmit={handleSubmit}
            className="card p-5 text-left space-y-4 w-full"
          >
            {isSubmitted ? (
              <div className="py-6 text-center space-y-2.5">
                <CheckCircle2 className="w-10 h-10 text-wedding-burgundy mx-auto" />
                <h4 className="text-base font-serif-luxury font-bold text-wedding-burgundy">
                  Cảm Ơn Bạn Rất Nhiều!
                </h4>
                <p className="text-[15px] text-wedding-subtext leading-relaxed">
                  Lời chúc của bạn đã được gửi thành công đến dâu rể.
                </p>
                <div className="pt-2 flex flex-col items-center gap-2 max-w-xs mx-auto">
                  <button
                    type="button"
                    onClick={() => setIsGiftModalOpen(true)}
                    className="btn btn-satin w-full"
                  >
                    <Gift className="w-4 h-4" />
                    <span>Gửi Quà Cưới Đến Dâu Rể</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("wishes")}
                    className="text-[15px] font-semibold text-wedding-burgundy underline hover:text-wedding-darkred cursor-pointer pt-0.5 whitespace-nowrap active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Xem sổ lưu bút
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-sm text-wedding-subtext underline hover:text-wedding-ink cursor-pointer active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Gửi thêm lời chúc khác
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Name Input */}
                <div>
                  <label className="block text-[15px] font-serif-luxury text-wedding-royalwine font-semibold mb-1.5">
                    Họ và tên của bạn <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Sơn Tùng M-TP"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-base px-4 py-2.5 rounded-2xl border border-wedding-softpink bg-white placeholder:text-wedding-subtext/80 focus:outline-none focus:ring-2 focus:ring-wedding-burgundy/30 motion-safe:transition-colors text-wedding-ink"
                  />
                </div>

                {/* Attendance Options */}
                <div>
                  <label className="block text-[15px] font-serif-luxury text-wedding-royalwine font-semibold mb-1.5">
                    Bạn sẽ tham dự chứ?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`min-h-[44px] px-1 whitespace-nowrap text-[15px] rounded-2xl font-medium border motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                        attending === "yes"
                          ? "bg-wedding-burgundy text-white border-wedding-burgundy shadow-xs"
                          : "bg-wedding-bg text-wedding-subtext border-wedding-softpink/60 hover:border-wedding-burgundy"
                      }`}
                    >
                      Sẽ Tham Dự
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("no")}
                      className={`min-h-[44px] px-1 whitespace-nowrap text-[15px] rounded-2xl font-medium border motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                        attending === "no"
                          ? "bg-wedding-burgundy text-white border-wedding-burgundy shadow-xs"
                          : "bg-wedding-bg text-wedding-subtext border-wedding-softpink/60 hover:border-wedding-burgundy"
                      }`}
                    >
                      Gửi Lời Chúc Phúc
                    </button>
                  </div>
                </div>

                {/* Guest Side */}
                <div>
                  <label className="block text-[15px] font-serif-luxury text-wedding-royalwine font-semibold mb-1.5">
                    Khách mời của
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-center text-[15px]">
                    {[
                      { id: "bride", label: "Nhà Gái" },
                      { id: "groom", label: "Nhà Trai" },
                      { id: "both", label: "Cả Hai" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGuestSide(item.id)}
                        className={`min-h-[44px] rounded-2xl font-medium border motion-safe:transition-colors duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-wedding-burgundy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                          guestSide === item.id
                            ? "bg-wedding-burgundy text-white border-wedding-burgundy"
                            : "bg-wedding-bg text-wedding-subtext border-wedding-softpink/60 hover:border-wedding-burgundy"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Number of guests (if attending) */}
                {attending === "yes" && (
                  <div>
                    <label className="block text-[15px] font-serif-luxury text-wedding-royalwine font-semibold mb-1.5">
                      Số lượng người tham dự
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full text-base px-4 py-2.5 rounded-2xl border border-wedding-softpink bg-white placeholder:text-wedding-subtext/80 focus:outline-none focus:ring-2 focus:ring-wedding-burgundy/30 text-wedding-ink"
                    >
                      <option value="1">Đi một mình (1 người)</option>
                      <option value="2">Đi cùng người thương (2 người)</option>
                      <option value="family">Đi cùng gia đình (3+ người)</option>
                    </select>
                  </div>
                )}

                {/* Wishes Message */}
                <div>
                  <label className="block text-[15px] font-serif-luxury text-wedding-royalwine font-semibold mb-1.5">
                    Lời chúc gửi đến dâu rể
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Gửi gắm lời chúc tốt đẹp nhất..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-base px-4 py-2.5 rounded-2xl border border-wedding-softpink bg-white placeholder:text-wedding-subtext/80 focus:outline-none focus:ring-2 focus:ring-wedding-burgundy/30 motion-safe:transition-colors text-wedding-ink resize-none"
                  />
                </div>

                {error && <p role="alert" className="text-[15px] text-wedding-crimson">{error}</p>}

                {/* Submit Button & Gift Button */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-satin w-full !px-3"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 motion-safe:animate-spin" />
                        <span>Đang gửi</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {attending === "no" ? "Gửi Lời Chúc" : "Xác Nhận"}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsGiftModalOpen(true)}
                    className="btn btn-line w-full !px-3"
                  >
                    <Gift className="w-4 h-4" />
                    <span>Gửi Quà Mừng</span>
                  </button>
                </div>
              </>
            )}
          </form>
        )}

        {/* TAB 2: GUEST BOOK WISHES LIST */}
        {activeTab === "wishes" && (
          <div className="card p-5 text-left w-full">
            <div className="flex items-center justify-between mb-2.5 border-b border-wedding-softpink/40 pb-1.5">
              <h4 className="text-[15px] font-serif-luxury font-bold text-wedding-burgundy">
                Sổ Lưu Bút ({wishesList.length})
              </h4>
              <span className="text-[13px] text-wedding-subtext font-light">
                Lời chúc quan khách
              </span>
            </div>

            {isLoadingWishes ? (
              <div className="py-6 text-center space-y-2 bg-wedding-bg/50 rounded-xl border border-wedding-softpink/30">
                <div className="w-5 h-5 border-2 border-wedding-burgundy/30 border-t-wedding-burgundy rounded-full motion-safe:animate-spin mx-auto" />
                <p className="text-sm text-wedding-subtext italic">
                  Đang đồng bộ sổ lưu bút…
                </p>
              </div>
            ) : wishesList.length === 0 ? (
              <div className="bg-wedding-bg/50 p-5 rounded-xl border border-wedding-softpink/40 text-center space-y-1.5">
                <HeartHandshake className="w-6 h-6 text-wedding-softpink mx-auto" />
                <p className="text-[15px] text-wedding-burgundy font-serif-luxury font-medium">
                  Chưa có lời chúc nào trong sổ lưu bút
                </p>
                <p className="text-[13px] text-wedding-subtext leading-relaxed">
                  Hãy là người đầu tiên gửi những lời chúc phúc ngọt ngào nhất!
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[42vh] overflow-y-auto pr-1">
                {wishesList.map((w, idx) => (
                  <div
                    key={idx}
                    className="bg-wedding-bg p-2.5 rounded-xl border border-wedding-softpink/40 shadow-xs hover:border-wedding-burgundy/30 motion-safe:transition-colors"
                  >
                    <div className="flex items-center justify-between text-sm mb-0.5">
                      <span className="font-bold text-wedding-burgundy">{w.name}</span>
                      <div className="flex items-center gap-1.5">
                        {w.date && (
                          <span className="text-[13px] text-wedding-subtext font-light">
                            {w.date}
                          </span>
                        )}
                        <span className="text-[13px] text-wedding-burgundy bg-white px-2 py-0.5 rounded-full border border-wedding-softpink/40 font-medium">
                          {w.side}
                        </span>
                      </div>
                    </div>
                    <p className="text-[15px] text-wedding-ink leading-relaxed">
                      {w.wishes}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveTab("form")}
              className="btn btn-line w-full mt-4"
            >
              <Send className="w-4 h-4" />
              <span>Gửi lời chúc của bạn</span>
            </button>
          </div>
        )}
      </div>

      {/* Gift QR Modal */}
      <GiftModal
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        defaultSide={guestSide === "groom" ? "groom" : "bride"}
      />
    </section>
  );
}
