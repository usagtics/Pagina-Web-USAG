import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/layout/Container";
import { siteConfig, whatsappConfig } from "@/app/data/navigation";

interface ContactCtaProps {
  titulo: string;
  descripcion: string;
  whatsappLabel?: string;
}

export function ContactCta({
  titulo,
  descripcion,
  whatsappLabel = "WhatsApp Admisiones",
}: ContactCtaProps) {
  const telHref = `tel:${siteConfig.contact.phone.replace(/\D/g, "")}`;

  return (
    <section className="py-14 lg:py-16">
      <Container className="max-w-5xl">
        <div className="rounded-2xl border border-border bg-brand px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight">
                {titulo}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                {descripcion}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-white/90"
              >
                <FaWhatsapp className="mr-2 h-4 w-4 text-[#25D366]" />
                {whatsappLabel}
              </a>
              <a
                href={telHref}
                className="inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="mr-2 h-4 w-4" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
