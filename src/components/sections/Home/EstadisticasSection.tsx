import { Container } from "@/components/layout/Container";
import { ContadorCifra } from "@/components/features/ContadorCifra";
import { homeData } from "@/app/data/home";

export function EstadisticasSection() {
  const { estadisticas } = homeData;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#162252] via-[#1E326B] to-[#2B4C9B] py-14 text-white lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />

      <Container className="relative z-10 max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
            {estadisticas.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {estadisticas.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-white/15">
          {estadisticas.items.map((item) => (
            <div key={item.label} className="px-4 text-center">
              <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                <ContadorCifra value={item.value} prefix={item.prefix} />
              </p>
              <p className="mt-2 text-xs font-medium tracking-wider text-white/80 uppercase sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
