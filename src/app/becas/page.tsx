import { PageHero } from "@/components/sections/PageHero";
import { SimuladorBecas } from "@/components/features/Becas/SimuladorBecas";
import { becasConfig } from "@/app/data/becas";

export default function BecasPage() {
  return (
    <main>
      <SimuladorBecas />
    </main>
  );
}
