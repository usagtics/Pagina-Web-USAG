"use client";

import { useEffect, useState } from "react";

const carreras = [
  "Carreras Administrativas",
  "Ingeniería en Mecánica Automotriz",
  "Enfermería",
  "Radiología e Imagen",
];

export function CarrerasSlider() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % carreras.length);
        setVisible(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-4 min-h-[4.5rem]">
      <p
        className={`inline-block border-b-[3px] border-[#2B4C9B] pb-1.5 bg-gradient-to-r from-[#162252] to-[#3D569E] bg-clip-text text-2xl font-bold leading-tight text-transparent transition-all duration-300 sm:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        {carreras[index]}
      </p>
    </div>
  );
}
