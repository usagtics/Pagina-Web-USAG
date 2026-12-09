import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { RecorridoViewer } from "@/components/features/RecorridoViewer";
import { homeData } from "@/app/data/home";

export function RecorridosSection() {
  const { recorridos } = homeData;

  return (
    <section className="border-b border-border bg-white py-16 lg:py-20">
      <Container className="max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#2B4C9B] uppercase sm:text-3xl">
            {recorridos.title}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            {recorridos.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-full">
              <Image
                src={recorridos.mascot.src}
                alt={recorridos.mascot.alt}
                fill
                sizes="(max-width: 1024px) 320px, 400px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <RecorridoViewer campus={recorridos.campus} />
          </div>
        </div>
      </Container>
    </section>
  );
}
