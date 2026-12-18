"use client";

import { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  ARTICULOS_REGLAMENTO,
  POLITICAS_CANCELACION,
  POLITICAS_REEMBOLSO,
  type PoliticaItem,
} from "@/app/data/politicaReembolso.data";

function SeccionPolitica({ item }: { item: PoliticaItem }) {
  const isDestacado = Boolean(item.destacado);

  return (
    <article
      id={item.id}
      className={`scroll-mt-32 ${
        isDestacado
          ? "border-l-4 border-brand bg-brand-light/60 px-6 py-5"
          : "border-b border-border pb-8 last:border-b-0"
      }`}
    >
      <div className="flex items-baseline gap-3">
        <span className="text-sm font-semibold text-brand">{item.numero}.</span>
        <h3 className="text-lg font-semibold text-ink">{item.titulo}</h3>
      </div>

      <div className="mt-3 pl-7 space-y-3 text-sm leading-7 text-muted">
        {item.introduccion && (
          <p className="font-medium text-ink">{item.introduccion}</p>
        )}

        {item.puntos && item.puntos.length > 0 && (
          <ul className="list-disc space-y-1.5 pl-5 marker:text-brand">
            {item.puntos.map((punto) => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
        )}

        {item.notas && item.notas.length > 0 && (
          <div className="space-y-2">
            {item.notas.map((nota) => (
              <p key={nota}>{nota}</p>
            ))}
          </div>
        )}

        {item.fundamento && (
          <p className="pt-1 text-xs text-muted">
            <span className="font-semibold text-brand">Fundamento:</span>{" "}
            {item.fundamento}
          </p>
        )}
      </div>
    </article>
  );
}

export default function PoliticaReembolsoSection() {
  const [reglamentoAbierto, setReglamentoAbierto] = useState(false);

  return (
    <section className="bg-white py-14 sm:py-20">
      <Container>
        <header className="max-w-3xl border-b border-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Colegio San Andrés de Guanajuato
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Política de Cancelación y Reembolso
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Disposiciones aplicables a inscripciones, bajas voluntarias o
            administrativas, colegiaturas y servicios escolares conforme al
            Reglamento Institucional vigente.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[240px_1fr] lg:items-start">
          <aside className="hidden lg:sticky lg:top-32 lg:block">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Contenido
            </p>
            <nav
              aria-label="Índice de la política"
              className="mt-4 flex flex-col border-l border-border text-sm"
            >
              <a
                href="#marco-reglamentario"
                className="-ml-px border-l-2 border-transparent py-2 pl-4 text-muted transition-colors hover:border-brand hover:text-brand"
              >
                Sustento reglamentario
              </a>
              <a
                href="#politica-cancelacion"
                className="-ml-px border-l-2 border-transparent py-2 pl-4 text-muted transition-colors hover:border-brand hover:text-brand"
              >
                I. Política de cancelación
              </a>
              <a
                href="#politica-reembolso"
                className="-ml-px border-l-2 border-transparent py-2 pl-4 text-muted transition-colors hover:border-brand hover:text-brand"
              >
                II. Política de reembolso
              </a>
              <a
                href="#casos-excepcionales"
                className="-ml-px border-l-2 border-transparent py-2 pl-4 text-muted transition-colors hover:border-brand hover:text-brand"
              >
                Casos excepcionales
              </a>
            </nav>

            <div className="mt-8 border-t border-border pt-6">
              <a
                href="/reglamentousag.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                <FileText className="h-4 w-4 shrink-0" />
                Consultar Reglamento (PDF)
              </a>
            </div>
          </aside>

          <div className="max-w-3xl space-y-14">
            <div
              id="marco-reglamentario"
              className="scroll-mt-32 border border-border bg-surface"
            >
              <button
                type="button"
                onClick={() => setReglamentoAbierto((prev) => !prev)}
                aria-expanded={reglamentoAbierto}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-brand-light/40"
              >
                <div>
                  <h2 className="text-base font-semibold text-ink">
                    Sustento en el Reglamento Institucional
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    Artículos 12, 22 al 30, 52, 61 inciso b) y 63 inciso d)
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                    reglamentoAbierto ? "rotate-180" : ""
                  }`}
                />
              </button>

              {reglamentoAbierto && (
                <dl className="divide-y divide-border border-t border-border bg-white px-6">
                  {ARTICULOS_REGLAMENTO.map((item) => (
                    <div
                      key={item.articulo}
                      className="grid gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-4"
                    >
                      <dt className="text-sm font-semibold text-brand">
                        {item.articulo}
                      </dt>
                      <dd className="text-sm leading-relaxed text-muted">
                        {item.descripcion}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div id="politica-cancelacion" className="scroll-mt-32">
              <div className="mb-8 border-b-2 border-brand pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Sección I
                </p>
                <h2 className="mt-1 text-2xl font-bold text-ink">
                  Política de Cancelación
                </h2>
              </div>

              <div className="space-y-8">
                {POLITICAS_CANCELACION.map((item) => (
                  <SeccionPolitica key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div id="politica-reembolso" className="scroll-mt-32">
              <div className="mb-8 border-b-2 border-brand pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Sección II
                </p>
                <h2 className="mt-1 text-2xl font-bold text-ink">
                  Política de Reembolso
                </h2>
              </div>

              <div className="space-y-8">
                {POLITICAS_REEMBOLSO.map((item) => (
                  <SeccionPolitica key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
