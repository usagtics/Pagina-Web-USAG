"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { admisionesData } from "@/app/data/admisiones";

export function AdmisionesFaq() {
  const [faqAbierta, setFaqAbierta] = useState<number | null>(0);

  return (
    <section className="border-b border-border py-14 lg:py-16">
      <Container className="max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            Dudas comunes
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-white">
          {admisionesData.faqs.map((faq, index) => {
            const abierta = faqAbierta === index;
            return (
              <div key={index} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setFaqAbierta(abierta ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-brand sm:text-base">
                    {faq.pregunta}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                      abierta ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {abierta && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {faq.respuesta}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
