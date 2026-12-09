import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { OfertaSlider } from "@/components/features/OfertaSlider";
import { homeData } from "@/app/data/home";
import { fetchExternalImage } from "next/dist/server/image-optimizer";

export function OfertaSection() {
  const { ofertaEducativa } = homeData;

  return (
    <section className="border-b border-border bg-white py-16 lg:py-20">
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-brand uppercase">
              {ofertaEducativa.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand sm:text-3xl lg:text-4xl">
              {ofertaEducativa.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              {ofertaEducativa.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="mt-8">
              <Button href={ofertaEducativa.cta.href} variant="primary">
                {ofertaEducativa.cta.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <OfertaSlider flyers={ofertaEducativa.flyers} />
          </div>
        </div>
      </Container>
    </section>
  );
}
