"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Flyer {
  src: string;
  alt: string;
}

interface OfertaSliderProps {
  flyers: Flyer[];
}

export function OfertaSlider({ flyers }: OfertaSliderProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (flyers.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((i) => (i === flyers.length - 1 ? 0 : i + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [flyers.length]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-white shadow-xl shadow-brand/15 ring-1 ring-border">
      <div className="relative aspect-square w-full">
        <Image
          src={flyers[current].src}
          alt={flyers[current].alt}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-contain transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
