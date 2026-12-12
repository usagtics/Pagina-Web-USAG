export interface Laboratorio {
  id: string;
  nombre: string;
  area: "Salud" | "Ingeniería" | "Tecnología";
  campus: string;
  descripcion: string;
  equipamiento: string[];
  imagenes: {
    src: string;
    alt: string;
  }[];
}

export const laboratoriosData = {
  hero: {
    eyebrow: "Infraestructura USAG",
    titulo: "Laboratorios especializados para práctica real",
    descripcion:
      "Conoce los espacios equipados donde nuestros estudiantes desarrollan habilidades clínicas, técnicas e ingenieriles desde los primeros cuatrimestres.",
    imagenFondo: "/simulador.png",
    ctaPrimario: {
      label: "Ver oferta educativa",
      href: "/oferta",
    },
    ctaSecundario: {
      label: "Proceso de admisión",
      href: "/admisiones",
    },
  },

  eyebrow: "Infraestructura",
  titulo: "Laboratorios especializados",
  descripcion:
    "Espacios equipados para la práctica real desde los primeros cuatrimestres, diseñados para fortalecer tu formación técnica y profesional.",

  laboratorios: [
    {
      id: "simulacion-clinica",
      nombre: "Laboratorio de Simulación Clínica, Anatomía 3D y Radiología",
      area: "Salud",
      campus: "Campus Chiapas",
      descripcion:
        "Espacio equipado con tecnología de simulación clínica, realidad virtual, anatomía 3D y radiología para prácticas supervisadas de enfermería general, cuidados intensivos, pediatría y diagnóstico por imagen.",
      equipamiento: [
        "Simuladores de anatomía 3D y entornos de realidad virtual",
        "Equipo y áreas de práctica para radiología e imagenología",
        "Camas hospitalarias, maniquíes de simulación clínica y signos vitales",
        "Material para canalización, inyectología, curación y procedimientos de enfermería",
      ],
      imagenes: [
        {
          src: "/simulador.png",
          alt: "Laboratorio de Simulación Clínica USAG",
        },
        {
          src: "/simulador-anatomia.jpg",
          alt: "Simulador de anatomía 3D USAG",
        },
        {
          src: "/simulador-anatomia1.jpg",
          alt: "Prácticas de anatomía 3D y realidad virtual",
        },
        {
          src: "/simulador-anatomia2.jpg",
          alt: "Estudiantes en simulador de anatomía 3D",
        },
        {
          src: "/simulador-clinica1.jpg",
          alt: "Prácticas clínicas de enfermería y radiología",
        },
        {
          src: "/simulador-clinica2.jpg",
          alt: "Área de simulación hospitalaria USAG",
        },
        {
          src: "/simulador-clinica3.jpg",
          alt: "Equipamiento de simulación clínica",
        },
        {
          src: "/simulador-clinica4.jpg",
          alt: "Prácticas supervisadas de enfermería",
        },
        {
          src: "/simulador-clinica5.jpg",
          alt: "Laboratorio clínico y radiología USAG",
        },
        {
          src: "/simulador-clinica6.jpg",
          alt: "Instalaciones de simulación clínica USAG",
        },
      ],
    },
    {
      id: "taller-automotriz",
      nombre: "Taller de Ingeniería y Mecánica Automotriz",
      area: "Ingeniería",
      campus: "Campus Centenario",
      descripcion:
        "Espacio práctico para diagnóstico electrónico, motores, sistemas de transmisión y mantenimiento automotriz.",
      equipamiento: [
        "Bancos de motores y herramientas de precisión",
        "Escáneres de diagnóstico automotriz",
        "Área de sistemas eléctricos y electrónicos",
      ],
      imagenes: [
        {
          src: "/automotriz2.jpg",
          alt: "Taller automotriz Campus Centenario",
        },
        {
          src: "/automotriz1.jpg",
          alt: "Taller automotriz Campus Centenario",
        },
        {
          src: "/automotriz3.jpg",
          alt: "Taller automotriz Campus Centenario",
        },
      ],
    },
    {
      id: "centro-computo",
      nombre: "Centro de Cómputo",
      area: "Tecnología",
      campus: "Campus Centro / Campus Cuba / Campus chiapas",
      descripcion:
        "Salas equipadas, diseño, gestión administrativa y uso de plataformas digitales.",
      equipamiento: [
        "Equipos de cómputo actualizados",
        "Acceso a palataforma educativa y biblioteca virtual",
        "Conectividad de alta velocidad",
      ],
      imagenes: [
        {
          src: "/cc1.jpeg",
          alt: "Centro de cómputo USAG",
        },
        {
          src: "/cc2.jpeg",
          alt: "Centro de cómputo USAG",
        },
        {
          src: "/cc3.jpeg",
          alt: "Centro de cómputo USAG",
        },
        {
          src: "/cc4.jpeg",
          alt: "Centro de cómputo USAG",
        },
      ],
    },
  ] as Laboratorio[],

  cta: {
    titulo: "¿Quieres conocer nuestras instalaciones?",
    descripcion:
      "Agenda un recorrido por el campus de tu interés y conoce de cerca los laboratorios de tu carrera.",
  },
};
