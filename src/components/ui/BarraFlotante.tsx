import Image from "next/image";
import Link from "next/link";
import { Calculator, Info, Phone } from "lucide-react";
import { siteConfig, whatsappConfig } from "@/app/data/navigation";

const btnClass =
  "group relative flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white transition-all duration-200 hover:scale-105 hover:bg-brand/90";

const tooltipClass =
  "pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100";

export function BarraFlotante() {
  const telefonoHref = `tel:${siteConfig.contact.phone.replace(/\D/g, "")}`;

  return (
    <aside
      aria-label="Accesos rápidos"
      className="fixed top-1/2 right-4 z-40 flex -translate-y-1/2 flex-col gap-2.5 rounded-full border border-border bg-white/95 p-2 shadow-lg shadow-brand/10 backdrop-blur-sm"
    >
      <Link
        href="/becas"
        aria-label="Calculadora de becas"
        className={btnClass}
      >
        <Calculator className="h-5 w-5" />
        <span className={tooltipClass}>Calculadora de becas</span>
      </Link>

      <a href={telefonoHref} aria-label="Llamar a USAG" className={btnClass}>
        <Phone className="h-5 w-5" />
        <span className={tooltipClass}>{siteConfig.contact.phone}</span>
      </a>

      <a
        href={whatsappConfig.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="group relative flex h-11 w-11 items-center justify-center transition-transform duration-200 hover:scale-110"
      >
        <Image
          src="/chatbot.png"
          alt="WhatsApp USAG"
          fill
          sizes="44px"
          className="object-contain drop-shadow-sm"
        />
        <span className={tooltipClass}>WhatsApp</span>
      </a>

      <Link
        href="/contacto"
        aria-label="Información y contacto"
        className={btnClass}
      >
        <Info className="h-5 w-5" />
        <span className={tooltipClass}>Información</span>
      </Link>
    </aside>
  );
}
