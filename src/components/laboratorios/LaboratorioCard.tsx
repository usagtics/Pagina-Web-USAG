import { CheckCircle2, MapPin } from "lucide-react";
import type { Laboratorio } from "@/app/data/laboratorios";
import { LaboratorioGallery } from "./LaboratorioGallery";

interface LaboratorioCardProps {
  lab: Laboratorio;
}

export function LaboratorioCard({ lab }: LaboratorioCardProps) {
  return (
    <article className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:grid-cols-12">
      <div className="lg:col-span-7">
        <LaboratorioGallery imagenes={lab.imagenes} area={lab.area} />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
          <MapPin className="h-4 w-4 text-brand" />
          <span>{lab.campus}</span>
        </div>

        <h3 className="mt-2 text-xl font-semibold text-brand sm:text-2xl">
          {lab.nombre}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {lab.descripcion}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
          {lab.equipamiento.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-muted"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
