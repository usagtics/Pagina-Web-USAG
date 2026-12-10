import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { noticiasData } from "@/app/data/noticias";

export function NoticiasSection() {
  return (
    <section className="border-b border-border bg-[#F7F9FC] py-16 lg:py-24">
      <Container className="max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2B4C9B] uppercase">
              {noticiasData.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#162252] sm:text-3xl lg:text-4xl">
              {noticiasData.title}
            </h2>
          </div>

          <Link
            href={noticiasData.cta.href}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#162252] transition-colors hover:text-[#2B4C9B]"
          >
            {noticiasData.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {noticiasData.items.map((noticia) => (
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

                  <h3 className="mt-2.5 line-clamp-2 text-lg font-semibold leading-snug text-[#162252] transition-colors group-hover:text-[#2B4C9B]">
                    {noticia.titulo}
                  </h3>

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
      </Container>
    </section>
  );
}
