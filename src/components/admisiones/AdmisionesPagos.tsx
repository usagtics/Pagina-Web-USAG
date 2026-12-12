import { CalendarClock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { admisionesData } from "@/app/data/admisiones";

export function AdmisionesPagos() {
  const { politicasPago } = admisionesData;

  return (
    <section className="border-b border-border py-14 lg:py-16">
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brand uppercase">
              <CalendarClock className="h-4 w-4" />
              Políticas de pago
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
              {politicasPago.titulo}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {politicasPago.descripcion}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {politicasPago.reglas.map((regla, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-slate-50/70 p-5"
              >
                <p className="text-sm font-semibold text-brand">
                  {regla.periodo}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {regla.detalle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
