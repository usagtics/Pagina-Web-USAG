import { Eye, ShieldCheck, Target } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { homeData } from "@/app/data/home";

export function IdentidadSection() {
  const { identidad } = homeData;

  return (
    <section className="border-b border-border bg-white py-16 lg:py-20">
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#162252] shadow-xl shadow-brand/15 ring-1 ring-brand/15">
              <video
                src={identidad.video.src}
                poster={identidad.video.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              >
                Tu navegador no soporta la reproducción de video.
              </video>
            </div>
          </div>

          <div className="space-y-7 lg:col-span-5">
            <div className="border-l-2 border-[#2B4C9B] pl-5">
              <div className="flex items-center gap-2 text-brand">
                <Target className="h-5 w-5 text-[#2B4C9B]" />
                <h3 className="text-lg font-semibold">Misión</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {identidad.mision}
              </p>
            </div>

            <div className="border-l-2 border-[#2B4C9B] pl-5">
              <div className="flex items-center gap-2 text-brand">
                <Eye className="h-5 w-5 text-[#2B4C9B]" />
                <h3 className="text-lg font-semibold">Visión</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {identidad.vision}
              </p>
            </div>

            <div className="border-l-2 border-[#2B4C9B] pl-5">
              <div className="flex items-center gap-2 text-brand">
                <ShieldCheck className="h-5 w-5 text-[#2B4C9B]" />
                <h3 className="text-lg font-semibold">Filosofía</h3>
              </div>
              <div className="mt-2 space-y-2">
                {identidad.filosofia.map((parrafo, index) => (
                  <p key={index} className="text-sm leading-relaxed text-muted">
                    {parrafo}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
