import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { nivelesOferta, ofertaData } from "@/app/data/oferta";

export default async function OfertaPage({
  searchParams,
}: {
  searchParams: Promise<{ nivel?: string }>;
}) {
  const { nivel } = await searchParams;
  const nivelActivo = nivel ?? "";

  const programasFiltrados = nivelActivo
    ? ofertaData.programas.filter((p) => p.nivel === nivelActivo)
    : ofertaData.programas;

  return (
    <main className="bg-[#F7F9FC] py-14 lg:py-20">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brand/80 uppercase">
            {ofertaData.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            {nivelActivo || ofertaData.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {ofertaData.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-6">
          <Link
            href="/oferta"
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              !nivelActivo
                ? "border-brand bg-brand text-white"
                : "border-border bg-white text-brand hover:border-brand/50"
            }`}
          >
            Todos ({ofertaData.programas.length})
          </Link>

          {nivelesOferta.map((item) => {
            const total = ofertaData.programas.filter(
              (p) => p.nivel === item,
            ).length;
            const isActive = nivelActivo === item;

            return (
              <Link
                key={item}
                href={`/oferta?nivel=${encodeURIComponent(item)}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-white text-brand hover:border-brand/50"
                }`}
              >
                {item} ({total})
              </Link>
            );
          })}
        </div>

        {programasFiltrados.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-border bg-white p-10 text-center">
            <p className="text-sm text-muted">
              Próximamente publicaremos los programas de este nivel.
            </p>
            <Link
              href="/oferta"
              className="mt-4 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Ver toda la oferta educativa
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programasFiltrados.map((programa) => (
              <Link
                key={programa.slug}
                href={`/oferta/${programa.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md hover:shadow-brand/8"
              >
                {programa.imagen && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#F7F9FC]">
                    <Image
                      src={programa.imagen}
                      alt={programa.nombre}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold tracking-wider text-brand/75 uppercase">
                    {programa.nivel}
                  </span>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-brand group-hover:text-brand/85">
                    {programa.nombre}
                  </h2>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                    {programa.resumen}
                  </p>

                  <div className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs text-muted">
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-brand" />
                      {programa.duracion} · {programa.modalidades.join(" / ")}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                      {programa.campus}
                    </p>
                  </div>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold tracking-wide text-brand uppercase">
                    Ver ficha completa
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
