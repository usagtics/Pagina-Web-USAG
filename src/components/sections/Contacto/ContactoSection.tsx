import Link from "next/link";
import { BookOpen, ChevronRight, Compass, Flag } from "lucide-react";
import { contactoData } from "@/app/data/contacto";
import { ContactoForm } from "@/components/features/Contacto/ContactoForm";

const beneficioIcons = {
  flag: Flag,
  book: BookOpen,
  compass: Compass,
};

export function ContactoSection() {
  return (
    <section className="rounded-3xl border border-border bg-[#F7F9FC] p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-widest text-brand/80 uppercase">
            {contactoData.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            {contactoData.title}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {contactoData.description}
          </p>

          <div className="mt-7 rounded-2xl bg-brand p-6 text-white shadow-sm">
            <h2 className="text-base font-semibold sm:text-lg">
              {contactoData.banner.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              {contactoData.banner.description}
            </p>
            <Link
              href={contactoData.banner.ctaHref}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-white uppercase transition-opacity hover:opacity-80"
            >
              {contactoData.banner.ctaLabel}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 space-y-5">
            {contactoData.beneficios.map((item) => {
              const Icon = beneficioIcons[item.icon];
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white text-brand shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brand">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <ContactoForm />
        </div>
      </div>
    </section>
  );
}
