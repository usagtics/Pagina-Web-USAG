import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { homeData } from "@/app/data/home";

export function CintilloQuienesSomos() {
  const { cintilloQuienesSomos } = homeData;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#162252] via-[#1E326B] to-[#2B4C9B] py-12 text-white lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />

      <Container className="relative z-10 max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 border-l-4 border-white/80 pl-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
              {cintilloQuienesSomos.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {cintilloQuienesSomos.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
              {cintilloQuienesSomos.description}
            </p>
          </div>

          <Link
            href={cintilloQuienesSomos.cta.href}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-[#162252] shadow-md shadow-black/15 transition-colors duration-200 hover:bg-white/90"
          ></Link>
        </div>
      </Container>
    </section>
  );
}
