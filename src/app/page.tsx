import { HeroSection } from "@/components/sections/HeroSection";
import { ScholarshipBanner } from "@/components/sections/ScholarshipBanner";
import { IdentidadSection } from "@/components/sections/Home/IdentidadSection";
import { CintilloSection } from "@/components/sections/Home/CintilloSection";
import { CintilloQuienesSomos } from "@/components/sections/Home/CintilloQuienesSomos";
import { OfertaSection } from "@/components/sections/Home/OfertaSection";
import { BeneficiosSection } from "@/components/sections/Home/BeneficiosSection";
import { EstadisticasSection } from "@/components/sections/Home/EstadisticasSection";
import { RecorridosSection } from "@/components/sections/Home/RecorridosSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CintilloQuienesSomos />
      <IdentidadSection />
      <CintilloSection />
      <OfertaSection />
      <BeneficiosSection />
      <EstadisticasSection />
      <RecorridosSection />
      <ScholarshipBanner />
    </main>
  );
}
