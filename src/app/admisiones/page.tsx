import { PageHero } from "@/components/sections/PageHero";
import { ContactCta } from "@/components/sections/ContactCta";
import { AdmisionesPasos } from "@/components/admisiones/AdmisionesPasos";
import { AdmisionesRequisitos } from "@/components/admisiones/AdmisionesRequisitos";
import { AdmisionesPagos } from "@/components/admisiones/AdmisionesPagos";
import { AdmisionesFaq } from "@/components/admisiones/AdmisionesFaq";
import { admisionesData } from "@/app/data/admisiones";

export default function AdmisionesPage() {
  return (
    <main className="bg-white">
      <PageHero
        {...admisionesData.hero}
        imagenAlt="Admisiones Universidad San Andrés de Guanajuato"
      />
      <AdmisionesPasos />
      <AdmisionesRequisitos />
      <AdmisionesPagos />
      <AdmisionesFaq />
      <ContactCta
        titulo={admisionesData.contacto.titulo}
        descripcion={admisionesData.contacto.descripcion}
        whatsappLabel="WhatsApp Admisiones"
      />
    </main>
  );
}
