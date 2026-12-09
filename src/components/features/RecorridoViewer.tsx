"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Compass, ExternalLink, X } from "lucide-react";
import type { RecorridoCampus } from "@/app/data/home";

interface RecorridoViewerProps {
  campus: RecorridoCampus[];
}

export function RecorridoViewer({ campus }: RecorridoViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openTour, setOpenTour] = useState<RecorridoCampus | null>(null);

  return (
    <>
      <div className="flex h-[540px] flex-col gap-2.5 lg:h-[440px] lg:flex-row">
        {campus.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-xl bg-[#162252] transition-all duration-500 ease-out ${
                isActive ? "flex-[3.5] shadow-xl shadow-[#162252]/15" : "flex-1"
              }`}
            >
              <Image
                src={item.thumbnail}
                alt={item.nombre}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className={`object-cover transition-all duration-700 ${
                  isActive
                    ? "scale-100 brightness-100"
                    : "scale-105 brightness-75 saturate-75 group-hover:brightness-90"
                }`}
              />

              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-[#0D1836]/95 via-[#0D1836]/35 to-transparent"
                    : "bg-gradient-to-t from-[#0D1836]/90 via-[#0D1836]/45 to-[#0D1836]/20"
                }`}
              />

              <div className="absolute top-4 left-4 z-10">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md transition-colors ${
                    isActive
                      ? "border-white/25 bg-white/15 text-white"
                      : "border-white/15 bg-black/25 text-white/80"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  360°
                </span>
              </div>

              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white sm:p-6">
                {isActive ? (
                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs font-medium tracking-widest text-white/75 uppercase">
                        {item.subtitulo}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        {item.nombre}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenTour(item);
                      }}
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#162252] uppercase shadow-md transition-colors hover:bg-white/90"
                    >
                      Iniciar recorrido
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-end justify-between lg:justify-center">
                    <span className="text-sm font-semibold tracking-wide text-white/95 lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180">
                      {item.nombre}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {openTour && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpenTour(null)}
        >
          <div
            className="relative flex h-[85vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#162252] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3 text-white">
              <div>
                <h3 className="text-sm font-semibold sm:text-base">
                  {openTour.nombre} — Recorrido 360°
                </h3>
                <p className="text-xs text-white/70">{openTour.subtitulo}</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={openTour.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
                >
                  Nueva pestaña
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpenTour(null)}
                  aria-label="Cerrar recorrido"
                  className="rounded-lg bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <iframe
              src={openTour.url}
              title={`Recorrido virtual ${openTour.nombre}`}
              allow="fullscreen; accelerometer; gyroscope; xr-spatial-tracking"
              allowFullScreen
              className="h-full w-full flex-1 border-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
