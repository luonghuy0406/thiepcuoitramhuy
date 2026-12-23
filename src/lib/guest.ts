"use client";

import { useEffect, useState } from "react";

/** Tên khách lấy từ đường dẫn: ?name=, ?to=, ?guest=, ?ten= hoặc ?u= */
export function useGuestName() {
  const [name, setName] = useState("");
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      const raw = ["name", "to", "guest", "ten", "u"].map((k) => q.get(k)).find(Boolean) ?? "";
      setName(raw.replace(/\+/g, " ").trim());
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  return name;
}
