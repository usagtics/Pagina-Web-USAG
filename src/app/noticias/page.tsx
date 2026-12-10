import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { noticiasData } from "@/app/data/noticias";

export default async function NoticiasPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const categoriaActiva = categoria ?? "";

  const categorias = Object.entries(
    noticiasData.items.reduce<Record<string, number>>((acc, item) => {
      acc[item.categoria] = (acc[item.categoria] ?? 0) + 1;
      return acc;
    }, {}),
  );

  const noticiasFiltradas = categoriaActiva
    ? noticiasData.items.filter((item) => item.categoria === categoriaActiva)
    : noticiasData.items;

  return (
    <main className="bg-[#F7F9FC] py-14 lg:py-20">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#2B4C9B] uppercase">
            {noticiasData.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#162252] sm:text-4xl">
            {categoriaActiva ? categoriaActiva : noticiasData.title}
          </h1>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-6">
          <Link
            href="/noticias"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              !categoriaActiva
                ? "border-[#162252] bg-[#162252] text-white"
                : "border-border bg-white text-[#162252] hover:border-[#2B4C9B]/50"
            }`}
          >
            Todas
            <span className="opacity-75">({noticiasData.items.length})</span>
          </Link>

          {categorias.map(([nombre, total]) => {
            const isActive = categoriaActiva === nombre;
            return (
              <Link
                key={nombre}
                href={`/noticias?categoria=${encodeURIComponent(nombre)}`}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-[#162252] bg-[#162252] text-white"
                    : "border-border bg-white text-[#162252] hover:border-[#2B4C9B]/50"
                }`}
              >
                {nombre}
                <span className="opacity-75">({total})</span>
              </Link>
            );
          })}
        </div>

        {noticiasFiltradas.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border bg-white p-10 text-center">
            <p className="text-sm text-muted">
              No hay noticias registradas en esta categoría.
            </p>
            <Link
              href="/noticias"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B4C9B] hover:text-[#162252]"
            >
              Ver todas las noticias
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {noticiasFiltradas.map((noticia) => (
              <article
                key={noticia.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2B4C9B]/35 hover:shadow-lg hover:shadow-[#162252]/8"
              >
                <Link
                  href={`/noticias/${noticia.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#162252]/10">
                    <Image
                      src={noticia.imagen}
                      alt={noticia.titulo}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted">
                      <span className="font-semibold text-[#2B4C9B]">
                        {noticia.categoria}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time>{noticia.fecha}</time>
                    </div>

                    <h2 className="mt-2.5 line-clamp-2 text-lg font-semibold leading-snug text-[#162252] transition-colors group-hover:text-[#2B4C9B]">
                      {noticia.titulo}
                    </h2>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                      {noticia.resumen}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold tracking-wide text-[#162252] uppercase">
                      Leer nota
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
