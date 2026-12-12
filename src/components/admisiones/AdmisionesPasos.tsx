import { Container } from "@/components/layout/Container";
import { admisionesData } from "@/app/data/admisiones";

export function AdmisionesPasos() {
  return (
    <section className="border-b border-border py-14 lg:py-16">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            Proceso de ingreso
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
            Inscríbete en 4 pasos
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {admisionesData.pasos.map((paso) => (
            <div
              key={paso.numero}
              className="rounded-xl border border-border bg-white p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-sm font-semibold text-brand">
                {paso.numero}
              </span>
              <h3 className="mt-4 text-base font-semibold text-brand">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
