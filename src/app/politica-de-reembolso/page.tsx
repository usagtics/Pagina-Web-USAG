import type { Metadata } from "next";
import PoliticaReembolsoSection from "@/components/sections/legal/PoliticaReembolsoSection";

export const metadata: Metadata = {
  title: "Política de Cancelación y Reembolso | USAG",
  description:
    "Consulta la política institucional de cancelación, bajas y reembolsos del Colegio San Andrés de Guanajuato.",
};

export default function PoliticaReembolsoPage() {
  return (
    <main>
      <PoliticaReembolsoSection />
    </main>
  );
}
