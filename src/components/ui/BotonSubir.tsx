"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BotonSubir() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const subir = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={subir}
      aria-label="Volver arriba"
      className={`fixed right-8 bottom-28 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#3D569E] via-[#26397A] to-[#162252] text-white shadow-lg shadow-[#0D1836]/30 ring-2 ring-white/30 transition-all duration-300 hover:-translate-y-1 hover:brightness-110 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5 stroke-[2.5]" />
    </button>
  );
}
