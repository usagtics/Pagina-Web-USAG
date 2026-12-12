import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

interface PageHeroProps {
  eyebrow: string;
  titulo: string;
  descripcion: string;
  imagenFondo: string;
  imagenAlt: string;
  imagePosition?: string;
  ctaPrimario?: { label: string; href: string };
  ctaSecundario?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  titulo,
  descripcion,
  imagenFondo,
  imagenAlt,
  imagePosition = "object-center",
  ctaPrimario,
  ctaSecundario,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[460px] items-center overflow-hidden border-b border-border bg-brand py-16 lg:min-h-[540px]">
      <Image
        src={imagenFondo}
        alt={imagenAlt}
        fill
        priority
        quality={95}
        sizes="100vw"
        className={`object-cover ${imagePosition}`}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-brand/95 via-brand/80 to-brand/40" />

      <Container className="relative z-10 max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-white/80 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {titulo}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            {descripcion}
          </p>

          {(ctaPrimario || ctaSecundario) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {ctaPrimario && (
                <Button href={ctaPrimario.href} variant="inverse">
                  {ctaPrimario.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {ctaSecundario && (
                <Button
                  href={ctaSecundario.href}
                  variant="outline"
                  className="!bg-transparent border-white/50 text-white hover:!bg-white/15"
                >
                  {ctaSecundario.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
