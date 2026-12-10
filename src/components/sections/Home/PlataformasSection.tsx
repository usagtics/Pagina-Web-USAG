import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  LayoutGrid,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { plataformasData } from "@/app/data/plataformas";

const platformIcons = {
  moodle: GraduationCap,
  saci: LayoutGrid,
  biblioteca: BookOpen,
};

export function PlataformasSection() {
  return (
    <section className="border-y border-border bg-[#F7F9FC] py-16 lg:py-20">
      <Container className="max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brand/80 uppercase">
            {plataformasData.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand sm:text-3xl">
            {plataformasData.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {plataformasData.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plataformasData.items.map((item) => {
            const Icon = platformIcons[item.id];

            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md hover:shadow-brand/8 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/8 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </div>

                <p className="mt-6 text-xs font-semibold tracking-wider text-brand/75 uppercase">
                  {item.subtitulo}
                </p>
                <h3 className="mt-1 text-xl font-bold text-brand">
                  {item.nombre}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.descripcion}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold tracking-wide text-brand uppercase">
                  {item.cta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
