import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { homeData } from "@/app/data/home";

export function ScholarshipBanner() {
  const { scholarshipBanner } = homeData;

  return (
    <section className="relative w-full overflow-hidden bg-brand py-16 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] translate-x-20 -skew-x-12 bg-white/[0.07] lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 select-none"
      >
        <Image
          src={scholarshipBanner.mascot.src}
          alt=""
          aria-hidden="true"
          width={560}
          height={560}
          className="pointer-events-none absolute -bottom-6 -left-10 h-[340px] w-auto max-w-none object-contain opacity-15 select-none sm:h-[420px] lg:-left-4 lg:h-[490px] lg:opacity-25"
        />
      </div>

      <Container className="relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border-l-2 border-white pl-3 text-xs font-bold tracking-widest text-white/90 uppercase">
              {scholarshipBanner.eyebrow}
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
              {scholarshipBanner.title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {scholarshipBanner.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/90 sm:text-sm">
              {scholarshipBanner.beneficios.map((item, index) => (
                <span key={item} className="inline-flex items-center gap-5">
                  {index > 0 && (
                    <span className="h-1 w-1 rounded-full bg-white/40" />
                  )}
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={scholarshipBanner.cta.href}
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95"
              >
                {scholarshipBanner.cta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 text-brand shadow-2xl shadow-black/25 sm:p-7">
              <div className="flex items-end justify-between border-b border-border pb-5">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-brand/80 uppercase">
                    Apoyo educativo USAG
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted">
                    Obtén desde el primer ciclo
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-bold tracking-wider text-muted uppercase">
                    Hasta
                  </span>
                  <span className="text-5xl leading-none font-black tracking-tight text-brand">
                    40%
                  </span>
                </div>
              </div>

              <ul className="mt-3 divide-y divide-border">
                {scholarshipBanner.tipos.map((beca) => (
                  <li key={beca.id}>
                    <Link
                      href={scholarshipBanner.cta.href}
                      className="group flex items-center justify-between gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-brand/5"
                    >
                      <div>
                        <p className="text-sm font-bold text-brand group-hover:text-brand/85">
                          Beca {beca.titulo}
                        </p>
                        <p className="text-xs text-muted">{beca.detalle}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-brand/8 px-2.5 py-1 text-xs font-extrabold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                          {beca.porcentaje}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
