"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";

interface BloquePeriodo {
  periodo: string;
  materias: string[];
}

export function PlanEstudios({ plan }: { plan: BloquePeriodo[] }) {
  const tamanoGrupo = 3;
  const grupos: BloquePeriodo[][] = [];

  for (let i = 0; i < plan.length; i += tamanoGrupo) {
    grupos.push(plan.slice(i, i + tamanoGrupo));
  }

  const [grupoActivo, setGrupoActivo] = useState(0);

  const getLabel = (grupo: BloquePeriodo[]) => {
    const primero = grupo[0].periodo.split(" ")[0];
    const ultimo = grupo[grupo.length - 1].periodo.split(" ")[0];
    return grupo.length === 1 ? grupo[0].periodo : `${primero} – ${ultimo}`;
  };

  return (
    <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
          <BookOpen className="h-5 w-5" />
          Plan de Estudios
        </h2>

        {grupos.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {grupos.map((grupo, idx) => (
              <button
                key={grupo[0].periodo}
                type="button"
                onClick={() => setGrupoActivo(idx)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  grupoActivo === idx
                    ? "bg-brand text-white"
                    : "bg-[#F7F9FC] text-brand hover:bg-brand/10"
                }`}
              >
                {getLabel(grupo)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {grupos[grupoActivo].map((bloque) => (
          <div
            key={bloque.periodo}
            className="overflow-hidden rounded-xl border border-border bg-white"
          >
            <h3 className="bg-brand px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-white uppercase">
              {bloque.periodo}
            </h3>
            <ul className="divide-y divide-border px-4 py-1 text-xs leading-relaxed text-muted">
              {bloque.materias.map((materia) => (
                <li key={materia} className="py-2">
                  {materia}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
