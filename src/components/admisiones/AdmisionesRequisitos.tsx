"use client";

import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { admisionesData } from "@/app/data/admisiones";

export function AdmisionesRequisitos() {
  const [nivelActivo, setNivelActivo] = useState(
    admisionesData.requisitosPorNivel[0].id,
  );

  const requisitoActual =
    admisionesData.requisitosPorNivel.find((r) => r.id === nivelActivo) ??
    admisionesData.requisitosPorNivel[0];

  return (
    <section className="border-b border-border bg-slate-50/50 py-14 lg:py-16">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            Documentación
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
            Requisitos generales por nivel
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {admisionesData.requisitosPorNivel.map((item) => {
            const activo = item.id === nivelActivo;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setNivelActivo(item.id)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  activo
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-white text-muted hover:border-brand/40 hover:text-brand"
                }`}
              >
                {item.nivel}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-brand">
            <FileText className="h-5 w-5" />
            <h3 className="text-lg font-semibold">{requisitoActual.nivel}</h3>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {requisitoActual.documentos.map((doc, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-muted"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>

          {requisitoActual.nota && (
            <p className="mt-5 rounded-lg bg-slate-50 px-4 py-3 text-xs text-muted">
              {requisitoActual.nota}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
