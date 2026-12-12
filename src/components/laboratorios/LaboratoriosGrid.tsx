import { Container } from "@/components/layout/Container";
import { laboratoriosData } from "@/app/data/laboratorios";
import { LaboratorioCard } from "./LaboratorioCard";

export function LaboratoriosGrid() {
  return (
    <section className="border-b border-border bg-slate-50/50 py-14 lg:py-20">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            {laboratoriosData.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl lg:text-4xl">
            {laboratoriosData.titulo}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {laboratoriosData.descripcion}
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {laboratoriosData.laboratorios.map((lab) => (
            <LaboratorioCard key={lab.id} lab={lab} />
          ))}
        </div>
      </Container>
    </section>
  );
}
