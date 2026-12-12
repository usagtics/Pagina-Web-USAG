import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCta } from "@/components/sections/ContactCta";
import { LaboratoriosGrid } from "@/components/laboratorios/LaboratoriosGrid";
import { laboratoriosData } from "@/app/data/laboratorios";

export const metadata: Metadata = {
  title: "Laboratorios Especializados | USAG",
  description:
    "Conoce los laboratorios de simulación clínica, talleres automotrices y centros de cómputo de la Universidad San Andrés de Guanajuato.",
};

export default function LaboratoriosPage() {
  return (
    <main className="bg-white">
      <PageHero
        {...laboratoriosData.hero}
        imagenAlt="Laboratorios especializados USAG"
      />
      <LaboratoriosGrid />
      <ContactCta {...laboratoriosData.cta} whatsappLabel="Agendar recorrido" />
    </main>
  );
}
