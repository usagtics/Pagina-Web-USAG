"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { homeData } from "@/app/data/home";

export function BeneficiosSection() {
  const { beneficios } = homeData;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="border-b border-border bg-white py-16 lg:py-24">
      <Container className="max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2B4C9B] uppercase">
              {beneficios.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#162252] sm:text-3xl lg:text-4xl">
              {beneficios.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Selecciona cada pilar para conocer cómo impulsamos tu formación.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:h-[360px] lg:flex-row">
          {beneficios.items.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                aria-expanded={isActive}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border text-left transition-all duration-500 ease-out focus:outline-none ${
                  isActive
                    ? "border-[#162252] bg-gradient-to-br from-[#162252] via-[#1E326B] to-[#2B4C9B] p-8 text-white lg:flex-[2.2]"
                    : "border-border bg-[#F7F9FC] p-6 text-[#162252] hover:border-[#2B4C9B]/40 hover:bg-[#EEF3FA] lg:flex-1"
                }`}
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase transition-colors ${
                      isActive ? "text-white/60" : "text-[#2B4C9B]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "rotate-45 text-white/80"
                        : "text-[#162252]/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#162252]"
                    }`}
                  />
                </div>

                <div className="mt-8 lg:mt-auto">
                  <h3
                    className={`font-semibold tracking-tight transition-all duration-300 ${
                      isActive
                        ? "text-2xl text-white sm:text-3xl"
                        : "text-lg text-[#162252] sm:text-xl"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div
                    className={`grid transition-all duration-500 ${
                      isActive
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-sm leading-relaxed text-white/85 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
