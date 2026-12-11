import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PlanEstudios } from "@/components/features/Oferta/PlanEstudios";
import { ProgramaCostos } from "@/components/sections/Oferta/ProgramaCostos";
import { ofertaData } from "@/app/data/oferta";

export function generateStaticParams() {
  return ofertaData.programas.map((p) => ({ slug: p.slug }));
}

export default async function ProgramaDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programa = ofertaData.programas.find((p) => p.slug === slug);

  if (!programa) notFound();

  return (
    <main className="bg-[#F7F9FC] py-12 lg:py-16">
      <Container className="max-w-7xl">
        <Link
          href="/oferta"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand/80 uppercase transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Oferta Educativa
        </Link>

        <section className="mt-6 rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-brand/8 px-3 py-1 text-brand">
              {programa.nivel}
            </span>
            {programa.rvoe && (
              <span className="rounded-full border border-border px-3 py-1 text-muted">
                {programa.rvoe}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            {programa.nombre}
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-xs font-semibold text-muted uppercase">
                  Duración
                </p>
                <p className="mt-0.5 text-sm font-semibold text-brand">
                  {programa.duracion}
                </p>
                <p className="text-xs text-muted">{programa.detalleDuracion}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-xs font-semibold text-muted uppercase">
                  Modalidad
                </p>
                <p className="mt-0.5 text-sm font-semibold text-brand">
                  {programa.modalidades.join(" y ")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-xs font-semibold text-muted uppercase">
                  Sede
                </p>
                <p className="mt-0.5 text-sm font-semibold text-brand">
                  {programa.campus}
                </p>
                <p className="text-xs text-muted">{programa.direccionCampus}</p>
              </div>
            </div>

            {programa.notaEgreso && (
              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">
                    Titulación
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {programa.notaEgreso}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
                <Calendar className="h-5 w-5" />
                Horarios
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {programa.horarios.map((grupo) => (
                  <div
                    key={grupo.modalidad}
                    className="rounded-xl border border-border bg-[#F7F9FC] p-4"
                  >
                    <h3 className="text-xs font-bold tracking-wider text-brand uppercase">
                      {grupo.modalidad}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
                      {grupo.opciones.map((opcion) => (
                        <li key={opcion}>{opcion}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {programa.planEstudios && programa.planEstudios.length > 0 && (
              <PlanEstudios plan={programa.planEstudios} />
            )}

            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
                <FileCheck2 className="h-5 w-5" />
                Requisitos de Inscripción
              </h2>
              <ul className="mt-5 space-y-3">
                {programa.requisitos.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <ProgramaCostos
            costos={programa.costos}
            fechasPago={programa.fechasPago}
          />
        </div>
      </Container>
    </main>
  );
}
