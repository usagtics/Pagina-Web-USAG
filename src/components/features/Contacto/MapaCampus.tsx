"use client";

import { useState } from "react";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { contactoData } from "@/app/data/contacto";

export function MapaCampus() {
  const [activo, setActivo] = useState(contactoData.campus[0]);

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activo.direccion,
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="mt-16 lg:mt-20">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-widest text-brand uppercase">
          Ubicaciones
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand sm:text-3xl">
          Nuestros Campus en León, Guanajuato
        </h2>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Selecciona un campus para ver su ubicación en el mapa y horarios de
          atención.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          {contactoData.campus.map((campus) => {
            const isActive = campus.id === activo.id;

            return (
              <button
                key={campus.id}
                type="button"
                onClick={() => setActivo(campus)}
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-brand bg-brand text-white shadow-md shadow-brand/15"
                    : "border-border bg-white text-brand hover:border-brand/40 hover:bg-[#F7F9FC]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold">{campus.nombre}</h3>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        isActive ? "text-white/80" : "text-brand/80"
                      }`}
                    >
                      {campus.nivel}
                    </p>
                  </div>
                  <MapPin
                    className={`h-5 w-5 shrink-0 ${
                      isActive ? "text-white/80" : "text-muted"
                    }`}
                  />
                </div>

                <div
                  className={`mt-3 space-y-1.5 text-xs ${
                    isActive ? "text-white/80" : "text-muted"
                  }`}
                >
                  <p>{campus.direccion}</p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    {campus.horario}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    {campus.telefono}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:col-span-7">
          <div className="relative min-h-[420px] flex-1 bg-[#F0F4FA] lg:min-h-[540px]">
            <iframe
              key={activo.id}
              src={embedUrl}
              title={`Mapa de ${activo.nombre}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-white px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-brand">
                {activo.nombre}
              </p>
              <p className="text-xs text-muted">{activo.direccion}</p>
            </div>

            <a
              href={activo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-brand px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              Cómo llegar
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
