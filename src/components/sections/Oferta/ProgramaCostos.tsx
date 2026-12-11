import Link from "next/link";
import type { ProgramaEducativo } from "@/app/data/oferta";

interface ProgramaCostosProps {
  costos: ProgramaEducativo["costos"];
  fechasPago?: string[];
}

export function ProgramaCostos({ costos, fechasPago }: ProgramaCostosProps) {
  return (
    <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-brand">Costos</h2>

        <dl className="mt-4 divide-y divide-border text-sm">
          {costos.map((costo) => (
            <div
              key={costo.concepto}
              className="flex items-center justify-between gap-4 py-3"
            >
              <dt className="text-muted">{costo.concepto}</dt>
              <dd className="font-semibold text-brand">{costo.monto}</dd>
            </div>
          ))}
        </dl>

        {fechasPago && fechasPago.length > 0 && (
          <div className="mt-5 rounded-xl bg-[#F7F9FC] p-4">
            <h3 className="text-xs font-bold tracking-wider text-brand uppercase">
              Fechas de pago posteriores al ingreso
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
              {fechasPago.map((regla) => (
                <li key={regla}>{regla}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 space-y-2.5">
          <Link
            href="/contacto"
            className="flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            Solicitar información
          </Link>
          <Link
            href="/becas"
            className="flex w-full items-center justify-center rounded-xl border border-brand px-5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            Calcular mi beca
          </Link>
        </div>
      </div>
    </aside>
  );
}
