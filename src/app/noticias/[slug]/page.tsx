import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { noticiasData } from "@/app/data/noticias";

export function generateStaticParams() {
  return noticiasData.items.map((item) => ({
    slug: item.slug,
  }));
}

export default async function NoticiaDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const noticia = noticiasData.items.find((item) => item.slug === slug);

  if (!noticia) {
    notFound();
  }

  const recientes = noticiasData.items
    .filter((item) => item.slug !== noticia.slug)
    .slice(0, 5);

  const categorias = Object.entries(
    noticiasData.items.reduce<Record<string, number>>((acc, item) => {
      acc[item.categoria] = (acc[item.categoria] ?? 0) + 1;
      return acc;
    }, {}),
  );

  return (
    <main className="bg-[#F7F9FC] py-12 lg:py-16">
      <Container className="max-w-7xl">
        <Link
          href="/#noticias"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2B4C9B] transition-colors hover:text-[#162252]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a noticias
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:col-span-8">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#162252]/8 px-3 py-1 font-semibold text-[#162252]">
                  <Tag className="h-3.5 w-3.5" />
                  {noticia.categoria}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {noticia.fecha}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#162252] sm:text-3xl lg:text-4xl">
                {noticia.titulo}
              </h1>

              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#162252]/10">
                <Image
                  src={noticia.imagen}
                  alt={noticia.titulo}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </div>

              <div className="mt-8 space-y-4 text-base leading-relaxed text-muted">
                {(noticia.contenido ?? [noticia.resumen]).map(
                  (parrafo, index) => (
                    <p key={index}>{parrafo}</p>
                  ),
                )}
              </div>
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <h2 className="border-b border-border pb-3 text-sm font-semibold tracking-wider text-[#162252] uppercase">
                Entradas recientes
              </h2>
              <ul className="mt-4 space-y-3">
                {recientes.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/noticias/${item.slug}`}
                      className="group block text-sm leading-snug text-muted transition-colors hover:text-[#2B4C9B]"
                    >
                      <span className="font-medium text-[#162252] group-hover:text-[#2B4C9B]">
                        {item.titulo}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted/80">
                        {item.fecha}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <h2 className="border-b border-border pb-3 text-sm font-semibold tracking-wider text-[#162252] uppercase">
                Categorías
              </h2>
              <ul className="mt-4 space-y-1.5 text-sm">
                {categorias.map(([nombre, total]) => (
                  <li key={nombre}>
                    <Link
                      href={`/noticias?categoria=${encodeURIComponent(nombre)}`}
                      className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-muted transition-colors hover:bg-[#F7F9FC] hover:text-[#162252]"
                    >
                      <span className="font-medium group-hover:text-[#2B4C9B]">
                        {nombre}
                      </span>
                      <span className="rounded-full bg-[#F0F4FA] px-2.5 py-0.5 text-xs font-semibold text-[#162252]">
                        {total}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#162252] to-[#2B4C9B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
            >
              Regresar al inicio
            </Link>
          </aside>
        </div>
      </Container>
    </main>
  );
}
