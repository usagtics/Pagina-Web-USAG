export interface CampusUbicacion {
  id: string;
  nombre: string;
  nivel: string;
  direccion: string;
  horario: string;
  telefono: string;
  mapsUrl: string;
}

export const contactoData = {
  eyebrow: "Solicita información",
  title: "¿Tienes alguna duda?",
  description:
    "Estamos para ayudarte. Déjanos tus datos y un asesor de admisiones se pondrá en contacto contigo.",
  banner: {
    title: "Inscripciones abiertas y becas académicas",
    description:
      "Conoce nuestros planes de estudio, horarios flexibles y opciones de apoyo educativo en León, Guanajuato.",
    ctaLabel: "Calcular mi beca",
    ctaHref: "/becas",
  },
  beneficios: [
    {
      icon: "flag" as const,
      title: "Encuentra tu próxima meta",
      description:
        "Conoce las opciones académicas en Preparatoria, TSU, Licenciaturas, Ingenierías, Especialidades y Posgrados.",
    },
    {
      icon: "book" as const,
      title: "Elige cómo quieres estudiar",
      description:
        "Descubre programas, planes de estudio y modalidades diseñadas para impulsar tu desarrollo.",
    },
    {
      icon: "compass" as const,
      title: "Da el siguiente paso",
      description:
        "Recibe orientación personalizada para resolver tus dudas e iniciar tu proceso en USAG.",
    },
  ],
  grados: [
    "Preparatoria y Bachillerato",
    "TSU y Diplomados",
    "Licenciaturas",
    "Ingenierías",
    "Especialidades y Posgrados",
  ],
  programasPorGrado: {
    "Preparatoria y Bachillerato": [
      "Preparatoria USAG",
      "Preparatoria 18+",
      "Bachillerato Tecnológico con Carrera Técnica en Enfermería General",
    ],
    "TSU y Diplomados": [
      "Técnico Superior Universitario en Radiología e Imagen",
      "Diplomado Auxiliar en Enfermería",
      "Diplomado en Ingeniería Mecánica",
    ],
    Licenciaturas: [
      "Licenciatura en Enfermería",
      "Licenciatura en Enfermería Escolarizada",
      "Licenciatura en Enfermería para Técnicos (TEU)",
      "Licenciatura en Enfermería Industrial",
      "Licenciatura en Radiología e Imagen",
      "Nivelación en Radiología e Imagen",
      "Equivalencia Licenciatura en Radiología e Imagen",
      "Licenciatura en Podología",
      "Licenciatura en Podología (Para Técnicos)",
      "Licenciatura en Podología (Nivelación por Experiencia)",
      "Licenciatura en Psicología",
      "Licenciatura en Trabajo Social",
      "Licenciatura en Derecho",
      "Licenciatura en Administración y Estrategias de Negocios",
      "Licenciatura en Enseñanza del Inglés",
    ],
    Ingenierías: [
      "Ingeniería Industrial",
      "Licenciatura en Ingeniería Mecánica y Electrónica Automotriz",
      "Licenciatura en Ingeniería y Electrónica Automotriz (Nivelación para Técnicos)",
      "Licenciatura en Ingeniería en Software y Sistemas",
    ],
    "Especialidades y Posgrados": [
      "Especialidad en Enfermería en Cuidados Intensivos",
      "Especialidad en Enfermería en Nefrología",
      "Especialidad en Enfermería Pediátrica",
      "Especialidad en Enfermería Médico-Quirúrgica",
      "Maestría en Gestión y Administración de Servicios de la Salud",
    ],
  } as Record<string, string[]>,
  campus: [
    {
      id: "bellavista",
      nombre: "Campus Bellavista",
      nivel: "Prepa USAG",
      direccion:
        "C. República de Cuba 201, Bellavista, 37360 León de los Aldama, Gto.",
      horario: "Lunes a Viernes: 8:00 – 18:00 h · Sábados: 8:00 – 15:00 h",
      telefono: "(477) 842 05 13",
      mapsUrl: "https://maps.app.goo.gl/jSSaVDjSzC9q9RXk8",
    },
    {
      id: "chiapas",
      nombre: "Campus Chiapas",
      nivel: "Licenciaturas",
      direccion:
        "Calle Chiapas 401, Bellavista, 37360 León de los Aldama, Gto.",
      horario: "Lunes a Viernes: 8:00 – 19:00 h · Sábados: 8:00 – 15:00 h",
      telefono: "(477) 411 89 10",
      mapsUrl: "https://maps.app.goo.gl/AF7aEAcwYyKYiDaH9",
    },
    {
      id: "centro",
      nombre: "Campus Centro",
      nivel: "Licenciaturas y Posgrados",
      direccion: "Portal Hidalgo #5, Col. Zona Centro, León, Gto.",
      horario: "Lunes a Viernes: 8:00 – 19:00 h · Sábados: 8:00 – 14:00 h",
      telefono: "(477) 132 95 49",
      mapsUrl: "https://maps.app.goo.gl/kACfG4DmeM6cwt6UA",
    },
    {
      id: "centenario",
      nombre: "Campus Centenario",
      nivel: "Ingenierías y Salud",
      direccion:
        "C. Centenario 345D, San Miguel, 37390 León de los Aldama, Gto.",
      horario: "Lunes a Viernes: 8:00 – 19:00 h · Sábados: 8:00 – 14:00 h",
      telefono: "(477) 595 46 62",
      mapsUrl: "https://maps.app.goo.gl/GXJwF589ZmiyHYJD9",
    },
    {
      id: "veracruz",
      nombre: "Campus Veracruz",
      nivel: "Ciencias de la Salud",
      direccion: "Veracruz 404, Arbide, 37360 León de los Aldama, Gto.",
      horario: "Lunes a Viernes: 8:00 – 19:00 h · Sábados: 8:00 – 14:00 h",
      telefono: "(477) 413 23 99",
      mapsUrl: "https://maps.app.goo.gl/TvRrPQpP3B9vqJQq9",
    },
  ] as CampusUbicacion[],
};
