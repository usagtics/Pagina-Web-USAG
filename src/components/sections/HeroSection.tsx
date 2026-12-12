import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CampusCarousel } from "@/components/features/CampusCarousel";
import { CarrerasSlider } from "@/components/features/CarrerasSlider";
import { homeData } from "@/app/data/home";

export function HeroSection() {
  const { hero } = homeData;

  return (
    <section className="border-b border-border bg-white pt-10 pb-16 lg:pt-14 lg:pb-20">
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-brand uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-brand sm:text-4xl lg:text-6xl lg:leading-[1.12]">
              {hero.title}
            </h1>
            <CarrerasSlider />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </div>

            <Link
              href="/laboratorios"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
            >
              Conoce nuestros laboratorios especializados
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <CampusCarousel />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-border border-t border-border pt-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="py-4 sm:px-6 sm:py-0 first:sm:pl-0"
            >
              <p className="text-lg font-semibold text-brand">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
