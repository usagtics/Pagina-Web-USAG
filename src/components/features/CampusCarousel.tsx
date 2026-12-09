"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const campusImages = [
  { src: "/campus/USAG-Arbide.jpg", alt: "Campus USAG Arbide" },
  { src: "/campus/USAG-Bellavista.jpg", alt: "Campus USAG Bellavista" },
  { src: "/campus/USAG-centenario.jpg", alt: "Campus USAG Centenario" },
  { src: "/campus/USAG-Centro.jpg", alt: "Campus USAG Centro" },
];

export function CampusCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % campusImages.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + campusImages.length) % campusImages.length,
    );
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl shadow-brand/15 ring-1 ring-brand/15"
    >
      {campusImages.map((image, index) => {
        const isActive = index === current;
        return (
          <div
            key={image.src}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isActive
                ? "z-10 scale-100 opacity-100"
                : "z-0 scale-105 opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority={index === 0}
              className="object-cover"
            />
          </div>
        );
      })}

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Imagen anterior"
        className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-brand shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white md:opacity-0 md:group-hover:opacity-100"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Siguiente imagen"
        className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-brand shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white md:opacity-0 md:group-hover:opacity-100"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand/70 px-3 py-1.5 backdrop-blur-md">
        {campusImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Ir a ${image.alt}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current
                ? "w-6 bg-white"
                : "w-1.5 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
