const RECORRIDOS_BASE_URL = process.env.NEXT_PUBLIC_RECORRIDOS_URL ?? "";

export interface RecorridoCampus {
  id: string;
  nombre: string;
  subtitulo: string;
  thumbnail: string;
  overlay: string;
  url: string;
}

export const homeData = {
  hero: {
    eyebrow: "Admisiones Abiertas 2026",
    title: "¡Tu futuro empieza aquí!",
    description:
      "Somos Universidad San Andrés de Guanajuato, tenemos más de 13 años de experiencia y 5 campus en León, Guanajuato. Contamos con una amplia oferta educativa en Áreas de la Salud, ingenierías, Ciencias Sociales y Humanidades, así como Preparatoria. Formamos líderes éticos, competentes y comprometidos con el desarrollo social.",
    primaryCta: { label: "Explorar oferta educativa", href: "/oferta" },
    secondaryCta: { label: "Calcular beca", href: "/becas" },
    stats: [
      { value: "100%", label: "Programas con validez oficial" },
      { value: "Presencial / En línea", label: "Modalidades flexibles" },
      { value: "Atención directa", label: "Seguimiento académico" },
    ],
  },

  scholarshipBanner: {
    eyebrow: "Simulador en línea",
    title: "¿Quieres conocer el costo real de tu colegiatura?",
    description:
      "Utiliza nuestra calculadora para estimar tu porcentaje de beca académica según tu promedio y modalidad, sin compromisos ni registros obligatorios.",
    cta: { label: "Ir a la calculadora de becas", href: "/becas" },
    mascot: {
      src: "/leoncito.png",
      alt: "Mascota USAG",
    },
    beneficios: ["Cálculo inmediato", "Sin registro previo", "Descarga en PDF"],
    tipos: [
      {
        id: "academica",
        titulo: "Académica",
        porcentaje: "Hasta 40%",
        detalle: "Según tu promedio",
      },
      {
        id: "convenio",
        titulo: "Convenio",
        porcentaje: "25%",
        detalle: "Empresas e instituciones",
      },
      {
        id: "egresado",
        titulo: "Egresado",
        porcentaje: "20%",
        detalle: "Continuidad USAG",
      },
      {
        id: "deportiva",
        titulo: "Deportiva / Cultural",
        porcentaje: "15%",
        detalle: "Equipos representativos",
      },
    ] as const,
  },
  identidad: {
    mision:
      "Educar personas para que, por medio del estudio, el diálogo y la reflexión, busquen la verdad y se comprometan con ella. Promover en los profesores y alumnos un humanismo que posibilite la construcción de un mundo más justo, a través del enriquecimiento de los saberes y el entendimiento entre los hombres.",
    vision:
      "Educar personas para que, por medio del estudio, el diálogo y la reflexión, busquen la verdad y se comprometan con ella. Promover en los profesores y alumnos un humanismo que posibilite la construcción de un mundo más justo, a través del enriquecimiento de los saberes y el entendimiento entre los hombres.",
    filosofia: [
      "En la UNIVERSIDAD SAN ANDRÉS DE GUANAJUATO, tenemos la finalidad de conservar, incrementar y transmitir el conocimiento y la cultura a través de la formación de profesionistas, docentes e investigadores, impulsando la práctica de la investigación científica.",
    ],
    video: {
      src: "/mision-vision-valores/bienvenida_usag.mp4",
      poster: "/campus/USAG-Arbide.jpg",
      title: "Video institucional USAG",
    },
  },
  cintillo: {
    eyebrow: "Estudia en USAG",
    quote: "Que nadie te robe tu sueño",
  },
  cintilloQuienesSomos: {
    eyebrow: "Nuestra Institución",
    title: "¿Quiénes somos?",
    description:
      "Conoce la historia, trayectoria y el compromiso educativo de la Universidad San Andrés de Guanajuato.",
    cta: {
      href: "/quienes-somos",
    },
  },
  ofertaEducativa: {
    eyebrow: "Programas con RVOE",
    title: "Nuestra Oferta Educativa",
    paragraphs: [
      "En la Universidad San Andrés de Guanajuato impulsamos una educación integral, innovadora y con enfoque profesional para transformar el futuro de nuestros estudiantes.",
      "Contamos con 5 campus en la ciudad de León, Guanajuato, ofreciendo una amplia oferta educativa que combina excelencia académica, formación práctica y desarrollo humano. Contamos con programas en áreas de Ciencias de la Salud, como Radiología, Enfermería y especialidades en Enfermería (Médico Quirúrgica, Pediátrica, Nefrología y Cuidados Intensivos); así como Ingenierías en Mecánica Automotriz, Sistemas, Industrial y Civil, además de diversas licenciaturas en el área de Humanidades.",
      "Nuestras carreras fueron diseñadas para preparar líderes capaces de responder a los retos del mundo actual. Además contamos con Reconocimiento de Validez Oficial (RVOE) en toda nuestra oferta educativa.",
    ],
    cta: {
      label: "Conoce nuestra oferta educativa",
      href: "/oferta-educativa",
    },
    flyers: [
      {
        src: "/ofertas-educativas/Artboard-1-80.jpg",
        alt: "Oferta Educativa USAG 1",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-2-80.jpg",
        alt: "Oferta Educativa USAG 2",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-4-80.jpg",
        alt: "Oferta Educativa USAG 3",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-5-80.jpg",
        alt: "Oferta Educativa USAG 4",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-6-80.jpg",
        alt: "Oferta Educativa USAG 5",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-7-80.jpg",
        alt: "Oferta Educativa USAG 6",
      },
      {
        src: "/ofertas-educativas/Artboard-1-copy-8-80.jpg",
        alt: "Oferta Educativa USAG 7",
      },
    ],
  },
  beneficios: {
    eyebrow: "¿Por qué elegirnos?",
    title: "Beneficios USAG",
    items: [
      {
        title: "Instalaciones de Vanguardia",
        description:
          "Contamos con espacios modernos, equipados con tecnología y recursos especializados que favorecen una experiencia educativa práctica, cómoda y alineada con las necesidades del entorno profesional.",
      },
      {
        title: "Clases Personalizadas",
        description:
          "Ofrecemos una atención cercana y acompañamiento académico que permite fortalecer las habilidades de cada estudiante mediante grupos con enfoque individualizado y docentes comprometidos con su desarrollo.",
      },
      {
        title: "Formación Académica y Humana",
        description:
          "En la Universidad San Andrés de Guanajuato formamos profesionistas competentes y personas integrales, impulsando valores, liderazgo, responsabilidad y compromiso social para enfrentar los desafíos del futuro.",
      },
    ],
  },
  estadisticas: {
    eyebrow: "Nuestra Trayectoria",
    title: "Estadísticas",
    items: [
      {
        value: 13,
        prefix: "+",
        label: "Años de experiencia",
      },
      {
        value: 10000,
        prefix: "+",
        label: "Alumnos egresados",
      },
      {
        value: 27,
        prefix: "+",
        label: "Licenciaturas y maestrías",
      },
      {
        value: 5,
        prefix: "",
        label: "Campus en León, Guanajuato",
      },
    ],
  },
  recorridos: {
    title: "Recorrido Virtual de Nuestros Campus",
    description:
      "Conoce y visita las instalaciones de nuestros Campus, a través de nuestro recorrido virtual.",
    mascot: {
      src: "/virtual-tour-usag.png",
      alt: "Mascota USAG con lentes de realidad virtual",
    },
    campus: [
      {
        id: "bellavista",
        nombre: "Campus Bellavista",
        subtitulo: "Prepa USAG",
        thumbnail: "/campus/USAG-Bellavista.jpg",
        overlay: "bg-[#1E3A8A]/80",
        url: `${RECORRIDOS_BASE_URL}/bellavista/index.html`,
      },
      {
        id: "arbide",
        nombre: "Campus Arbide",
        subtitulo: "Licenciaturas",
        thumbnail: "/campus/USAG-Arbide.jpg",
        overlay: "bg-[#15803D]/80",
        url: `${RECORRIDOS_BASE_URL}/arbide/index.html`,
      },
      {
        id: "centro",
        nombre: "Campus Centro",
        subtitulo: "Licenciaturas y Posgrados",
        thumbnail: "/campus/USAG-Centro.jpg",
        overlay: "bg-[#6B21A8]/80",
        url: `${RECORRIDOS_BASE_URL}/centro/index.html`,
      },
      {
        id: "centenario",
        nombre: "Campus Centenario",
        subtitulo: "Ingenierías y Salud",
        thumbnail: "/campus/USAG-Centenario.jpg",
        overlay: "bg-[#BE123C]/80",
        url: `${RECORRIDOS_BASE_URL}/centenario/index.html`,
      },
    ] as RecorridoCampus[],
  },
};
