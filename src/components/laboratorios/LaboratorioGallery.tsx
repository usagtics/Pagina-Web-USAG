"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Laboratorio } from "@/app/data/laboratorios";

interface LaboratorioGalleryProps {
  imagenes: Laboratorio["imagenes"];
  area: Laboratorio["area"];
}

export function LaboratorioGallery({
  imagenes,
  area,
}: LaboratorioGalleryProps) {
  const [fotoIndex, setFotoIndex] = useState(0);
  const totalFotos = imagenes.length;
  const fotoActual = imagenes[fotoIndex];

  const anterior = () =>
    setFotoIndex((prev) => (prev === 0 ? totalFotos - 1 : prev - 1));
  const siguiente = () =>
    setFotoIndex((prev) => (prev === totalFotos - 1 ? 0 : prev + 1));

  return (
    <div className="relative aspect-[16/10] w-full bg-slate-100">
      {fotoActual && (
        <Image
          src={fotoActual.src}
          alt={fotoActual.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      )}

      <span className="absolute top-3 left-3 rounded-md bg-brand/90 px-2.5 py-1 text-xs font-medium text-white">
        {area}
      </span>

      {totalFotos > 1 && (
        <>
          <button
            type="button"
            onClick={anterior}
            aria-label="Foto anterior"
            className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white transition hover:bg-black/70"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={siguiente}
            aria-label="Siguiente foto"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white transition hover:bg-black/70"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs text-white">
            {fotoIndex + 1} / {totalFotos}
          </div>
        </>
      )}
    </div>
  );
}
