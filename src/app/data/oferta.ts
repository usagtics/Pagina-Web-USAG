export type NivelEducativo =
  | "Preparatoria y Bachillerato"
  | "TSU y Diplomados"
  | "Licenciaturas"
  | "Ingenierías"
  | "Especialidades y Posgrados";

export interface ProgramaEducativo {
  slug: string;
  nombre: string;
  nivel: NivelEducativo;
  campus: string;
  imagen?: string;
  direccionCampus: string;
  duracion: string;
  detalleDuracion: string;
  rvoe?: string;
  modalidades: string[];
  notaEgreso?: string;
  resumen: string;
  horarios: {
    modalidad: string;
    opciones: string[];
  }[];
  requisitos: string[];
  costos: {
    concepto: string;
    monto: string;
  }[];
  fechasPago?: string[];
  planEstudios?: {
    periodo: string;
    materias: string[];
  }[];
}

export const nivelesOferta: NivelEducativo[] = [
  "Preparatoria y Bachillerato",
  "TSU y Diplomados",
  "Licenciaturas",
  "Ingenierías",
  "Especialidades y Posgrados",
];

export const ofertaData = {
  eyebrow: "Oferta Educativa",
  title: "Programas Académicos",
  description:
    "Conoce nuestros planes con validez oficial, horarios flexibles y enfoque práctico en León, Guanajuato.",
  programas: [
    {
      slug: "licenciatura-en-radiologia-e-imagen",
      nombre: "Licenciatura en Radiología e Imagen",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/lic-radiologia-imagen.png",
      campus: "Campus Veracruz",
      direccionCampus: "Calle Veracruz #404, Colonia Arbide, León, Gto.",
      duracion: "4 años",
      detalleDuracion: "10 cuatrimestres + servicio social profesional",
      rvoe: "RVOE Federal 20231946",
      modalidades: ["Presencial", "En línea"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en diagnóstico por imagen con modalidad presencial o en línea y validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Sábado: 8:00 a.m. a 3:30 p.m.",
            "Martes y Jueves Matutino: 9:00 a.m. a 1:30 p.m.",
            "Martes y Jueves Vespertino: 3:30 p.m. a 8:00 p.m.",
          ],
        },
        {
          modalidad: "En línea",
          opciones: ["Sin horarios fijos"],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
        "Constancia laboral (opcional)",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$2,500.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$2,000.00" },
        { concepto: "Mensualidad", monto: "$3,400.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Anatomía Humana I",
            "Radiología e Imagenología",
            "Bioética",
            "Comunicación",
            "Enfermería y Salud",
            "Física de la Radiación",
            "Comprensión y Expresión Literaria",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Anatomía Humana II",
            "Imagenología I",
            "Desarrollo Sustentable y Medio Ambiente",
            "Tecnologías de la Información y la Comunicación",
            "Fisiología Humana",
            "Laboratorio de Simulación Imagenológica I",
            "Metodología de la Investigación",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Anatomía Radiológica I",
            "Imagenología II",
            "Seguridad y Protección Radiológica",
            "Inglés I",
            "Laboratorio de Simulación Imagenológica II",
            "Equipamiento y Material Radiológico",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Anatomía Radiológica II",
            "Estudios Especiales",
            "Radioterapia",
            "Inglés II",
            "Laboratorio de Simulación Imagenológica III",
            "Atención Integral",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Ortopedia por Imagen",
            "Estudios Especiales II",
            "Radioterapia II",
            "Inglés Técnico",
            "Mastografía",
            "Laboratorio de Simulación Imagenológica IV",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Anatomía Radiológica III",
            "Densitometría Ósea",
            "Bioestadística",
            "Tomografía Computarizada",
            "Radiología en Urgencias Médicas I",
            "Laboratorio de Simulación Imagenológica V",
            "Imagen Dental",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Anatomía Radiológica IV",
            "Litotripsia Extracorpórea",
            "Imagenología Pediátrica",
            "Resonancia Magnética I",
            "Radiología en Urgencias Médicas II",
            "Laboratorio de Simulación Imagenológica VI",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Patología de Radiodiagnóstico",
            "Ecografía",
            "Administración",
            "Resonancia Magnética II",
            "Método Científico y Proyecto de Investigación",
            "Laboratorio de Simulación Imagenológica VII",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Patología en Radiodiagnóstico II",
            "Ultrasonido",
            "Administración del Departamento de Radiología",
            "Toxicología en Medio de Contraste I",
            "Proyectos de Investigación (Desarrollo)",
            "Laboratorio de Simulación Imagenológica VIII",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "10° Cuatrimestre",
          materias: [
            "Medicina Nuclear",
            "Hemodinamia y Radiología Intervencionista",
            "Legislación y Derechos Humanos",
            "Toxicología en Medio de Contraste II",
            "Seminario de Investigación",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "11° Cuatrimestre",
          materias: ["Práctica Profesional"],
        },
        {
          periodo: "12° Cuatrimestre",
          materias: ["Servicio Profesional"],
        },
      ],
    },
    {
      slug: "tsu-en-radiologia-e-imagen",
      nombre: "Técnico Superior Universitario en Radiología e Imagen",
      nivel: "TSU y Diplomados",
      imagen: "/Ofertas-Educaticas/tsu-radiologia-imagen.png",
      campus: "Campus Veracruz",
      direccionCampus: "Calle Veracruz #404, Colonia Arbide, León, Gto.",
      duracion: "2 años",
      detalleDuracion:
        "6 cuatrimestres + 1 año de prácticas y servicio social profesional",
      rvoe: "RVOE Federal 20233536",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación técnica superior presencial en técnicas radiológicas y diagnóstico por imagen con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Martes y Jueves Matutino: 9:00 a.m. a 1:30 p.m.",
            "Sábado: 8:00 a.m. a 3:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$2,000.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$2,000.00" },
        { concepto: "Mensualidad", monto: "$3,200.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Anatomía Humana I",
            "Técnicas Radiológicas I",
            "Metodología de la Investigación",
            "Física",
            "Seguridad y Protección Radiológica",
            "Enfermería I",
            "Terminología Médica I",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Anatomía Humana II",
            "Técnicas Radiológicas II",
            "Anatomía Radiológica I",
            "Medios de Contraste",
            "Inglés I",
            "Enfermería II",
            "Terminología Médica I",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Anatomía Humana III",
            "Técnicas Radiológicas III",
            "Anatomía Radiológica II",
            "Enfermería III",
            "Inglés II",
            "Tecnologías de Información y Comunicación I",
            "Ética y Desarrollo Profesional del Radiólogo",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Anatomía Humana IV",
            "Técnicas Radiológicas IV",
            "Anatomía Radiológica III",
            "Desarrollo Sustentable y Medio Ambiente en Radiología e Imagen",
            "Inglés III",
            "Tecnologías de Información y Comunicación II",
            "Radioterapia",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Anatomía Humana V",
            "Anatomía Radiológica IV",
            "Medicina Nuclear",
            "Inglés IV",
            "Atención y Manipulación Radiológica en Pacientes con Capacidades Diferentes",
            "Mastografía I",
            "Estudios Contrastados I",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Anatomía Humana VI",
            "Anatomía Radiológica V",
            "Hemodinamia",
            "Inglés V",
            "Seminario de Investigación",
            "Mastografía II",
            "Estudios Contrastados II",
          ],
        },
      ],
    },
    {
      slug: "equivalencia-licenciatura-en-radiologia-e-imagen",
      nombre: "Equivalencia Licenciatura en Radiología e Imagen",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/equivalencia-radiologia-imagen.png",
      campus: "Campus Veracruz",
      direccionCampus: "Calle Veracruz #404, Colonia Arbide, León, Gto.",
      duracion: "4 cuatrimestres",
      detalleDuracion:
        "Equivalencia (7° a 10° cuatrimestre + práctica y servicio profesional)",
      rvoe: "RVOE Federal 20231946",
      modalidades: ["Presencial", "En línea"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Programa de equivalencia para técnicos en radiología que buscan obtener el grado de licenciatura en modalidad presencial o en línea.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: ["Sábado: 8:00 a.m. a 3:30 p.m."],
        },
        {
          modalidad: "En línea",
          opciones: ["Sin horarios fijos"],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "Certificado de carrera técnica / constancia de término",
        "Título de carrera técnica (en caso de tenerlo)",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "CV actualizado",
        "Constancia laboral",
        "Carta intención",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$3,000.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$2,000.00" },
        { concepto: "Mensualidad", monto: "$3,400.00" },
        { concepto: "Mensualidad para egresados", monto: "$3,200.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Anatomía Radiológica IV",
            "Litotripsia Extracorpórea",
            "Imagenología Pediátrica",
            "Resonancia Magnética I",
            "Radiología en Urgencias Médicas II",
            "Laboratorio de Simulación Imagenológica VI",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Patología de Radiodiagnóstico",
            "Ecografía",
            "Administración",
            "Resonancia Magnética II",
            "Método Científico y Proyecto de Investigación",
            "Laboratorio de Simulación Imagenológica VII",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Patología en Radiodiagnóstico II",
            "Ultrasonido",
            "Administración del Departamento de Radiología",
            "Toxicología en Medio de Contraste I",
            "Proyectos de Investigación (Desarrollo)",
            "Laboratorio de Simulación Imagenológica VIII",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "10° Cuatrimestre",
          materias: [
            "Medicina Nuclear",
            "Hemodinamia y Radiología Intervencionista",
            "Legislación y Derechos Humanos",
            "Toxicología en Medio de Contraste II",
            "Seminario de Investigación",
            "Práctica Profesional",
          ],
        },
        {
          periodo: "11° Cuatrimestre",
          materias: ["Práctica Profesional"],
        },
        {
          periodo: "12° Cuatrimestre",
          materias: ["Servicio Profesional"],
        },
      ],
    },
    {
      slug: "licenciatura-en-trabajo-social",
      nombre: "Licenciatura en Trabajo Social",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/trabajo-social.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20130045",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en intervención social, desarrollo comunitario y gestión de políticas y proyectos sociales con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Jueves y Viernes: 5:00 p.m. a 9:00 p.m.",
            "Domingo: 8:00 a.m. a 3:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Introducción al Trabajo Social",
            "Sociología General",
            "Antropología Social",
            "Ética y Deontología del Trabajo Social",
            "Comunicación Oral y Escrita",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Historia del Trabajo Social",
            "Política y Sociedad en México",
            "Introducción al Derecho",
            "Diversidad Cultural e Interculturalidad",
            "Tecnologías de la Información y Comunicaciones Aplicadas al Trabajo Social",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Economía Social y Solidaria",
            "Geografía Social y Comunitaria",
            "Epistemología y Teorías del Conocimiento Social",
            "Lengua y Discurso en la Intervención Social",
            "Fundamentos de la Investigación Social",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Epidemiología Social",
            "Salud Pública y Determinantes Sociales",
            "Derechos Humanos y Trabajo Social",
            "Habilidades para el Autocuidado Profesional",
            "Ética en la Investigación e Intervención Social",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Atención Primaria, Asistencia Social y Comunitaria",
            "Salud Mental y Acompañamiento Psicosocial",
            "Intervención con Grupos en Situación de Vulnerabilidad",
            "Diagnóstico Social, Individual y Grupal",
            "Diagnóstico Organizacional e Institucional",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Planificación Social y Participación Comunitaria",
            "Diseño y Evaluación de Proyectos Sociales",
            "Planeación Estratégica en Trabajo Social",
            "Práctica de Observación en Trabajo Social",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Intervención Multidisciplinaria en Atención Primaria de Salud (APS)",
            "Diseño de Proyectos Comunitarios",
            "Perspectiva de Género y Diversidad",
            "Práctica de Intervención Comunitaria Inicial",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Gestión y Evaluación de Políticas Sociales",
            "Intervención Socioeducativa",
            "Gestión de Recursos y Proyectos Sociales",
            "Práctica de Intervención en Instituciones Sociales",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Trabajo Social en Instituciones de Salud",
            "Planeación y Evaluación de Programas Sociales",
            "Trabajo Social y Justicia Restaurativa",
            "Práctica en Estrategias de Intervención con Grupos",
          ],
        },
        {
          periodo: "10° Cuatrimestre",
          materias: [
            "Trabajo Social y Enfermedades Crónicas y Terminales",
            "Trabajo Social y Salud Reproductiva",
            "Innovación y Tecnologías para la Intervención Social",
            "Práctica de Intervención Institucional y Comunitaria",
          ],
        },
        {
          periodo: "11° Cuatrimestre",
          materias: [
            "Métodos de Investigación en Trabajo Social",
            "Marco Legal y Políticas de Salud en México",
            "Trabajo Social en Contextos Globales y Emergentes",
            "Práctica de Intervención Profesional Compleja",
          ],
        },
        {
          periodo: "12° Cuatrimestre",
          materias: [
            "Seminario de Titulación",
            "Debates Contemporáneos en Trabajo Social",
            "Empleabilidad y Transición al Ejercicio Profesional",
            "Práctica Profesional Integrativa",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-pedagogia",
      nombre: "Licenciatura en Pedagogía",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/pedagogia.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20252527",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en diseño curricular, planeación educativa y evaluación de procesos de enseñanza-aprendizaje con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Martes y Miércoles: 5:00 p.m. a 9:00 p.m.",
            "Domingo: 8:00 a.m. a 3:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Teoría Pedagógica I",
            "Educación y Cultura",
            "Sociología Educativa",
            "Desarrollo Psíquico del Niño",
            "Psicología y Educación",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Teoría Pedagógica II",
            "Historia de la Pedagogía",
            "Didáctica General I",
            "Conocimiento de la Adolescencia",
            "Filosofía de la Educación",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Educación en la Adultez",
            "Teorías del Aprendizaje",
            "Tecnología en la Educación",
            "Historia de la Educación en México",
            "Didáctica General II",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Metodología de la Investigación",
            "Psicotécnica Pedagógica",
            "Lenguaje, Lectura y Escritura",
            "Bases Biológicas del Aprendizaje",
            "Técnicas y Estrategias de Aprendizaje",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Metodología de la Investigación II",
            "Comunicación Educativa",
            "Problemas Psicológicos del Aprendizaje",
            "Corrientes Pedagógicas Contemporáneas",
            "Planeación Educativa",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Estadística en la Educación I",
            "Epistemología",
            "Aprendizaje Estratégico",
            "Creatividad en la Educación",
            "Evaluación del Proceso Educativo",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Estadística en la Educación II",
            "Sistema Educativo Nacional",
            "Educación y Globalización",
            "Educación Inclusiva",
            "Administración de la Educación",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Economía y Política de México",
            "Seminario de Tesis",
            "Diseño Curricular",
            "Legislación y Política Educativa",
            "Ética Profesional",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Nuevos Paradigmas de la Educación",
            "Diseño y Evaluación de Proyectos Educativos",
            "Orientación Vocacional",
            "Formación y Capacitación de Recursos Humanos",
            "Formación de Emprendedores",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-derecho",
      nombre: "Licenciatura en Derecho",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/derecho.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20252529",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación jurídica integral en derecho civil, penal, mercantil, laboral y juicios orales con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: ["Jueves y Viernes: 5:00 p.m. a 9:00 p.m."],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Teoría Económica",
            "Introducción al Derecho",
            "Metodología de la Investigación Jurídica",
            "Teoría General del Estado",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Derecho Romano",
            "Sociología del Derecho",
            "Derecho Constitucional",
            "Teoría de la Argumentación Jurídica",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Derechos Humanos y Garantías",
            "Filosofía del Derecho",
            "Teoría General del Proceso",
            "Derecho Económico",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Derecho Civil I",
            "Amparo",
            "Derecho del Trabajo",
            "Derecho Administrativo",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Derecho Civil II",
            "Criminología",
            "Derecho Fiscal",
            "Derecho Internacional",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Derecho Civil III",
            "Derecho Penal I",
            "Derecho Mercantil I",
            "Derecho Aduanal",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Derecho Civil IV",
            "Sistema Político del Derecho",
            "Derecho Penal II",
            "Derecho Mercantil II",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Derecho Procesal Civil",
            "Derecho Procesal Penal",
            "Seminario de Derecho Penal",
            "Sistemas Jurídicos Contemporáneos",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Seminario de Titulación",
            "Ética Profesional",
            "Juicios Orales en Materia Penal",
            "Delitos Especiales",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-psicologia",
      nombre: "Licenciatura en Psicología",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/psicologia.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 890038",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en psicología clínica, educativa, social y organizacional con enfoque práctico y validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Martes y Miércoles: 5:00 p.m. a 9:00 p.m.",
            "Domingo: 8:00 a.m. a 3:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Introducción a la Psicología",
            "Matemáticas I",
            "Teorías y Sistemas de Psicología",
            "Lógica Simbólica",
            "Bases Biológicas de la Conducta",
            "Técnicas de Investigación",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Problemas del Conocimiento",
            "Matemáticas II",
            "Sensopercepción",
            "Anatomía y Fisiología del Sistema Nervioso",
            "Motivación y Emoción",
            "Antropología Filosófica",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Estadística Descriptiva",
            "Aprendizaje y Memoria",
            "Teorías de la Personalidad I",
            "Filosofía de la Ciencia",
            "Psicología Diferencial",
            "Neurofisiología",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Psicopatología",
            "Estadística Diferencial",
            "Teorías de la Personalidad II",
            "Teoría de la Medida",
            "Desarrollo Psicológico I",
            "Pensamiento y Lenguaje",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Psicofisiología",
            "Desarrollo Psicológico II",
            "Psicometría",
            "Psicología Experimental",
            "Psicología Clínica",
            "Psicología del Trabajo",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Análisis Experimental de la Conducta",
            "Psicodinámica de Grupos I",
            "Evolución de la Personalidad",
            "Psicología Social",
            "Psicología Educacional",
            "Teoría y Técnica de la Entrevista",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Psicodinámica de Grupos II",
            "Diseño Curricular I",
            "Reclutamiento y Selección Técnica de Personal",
            "Orientación Vocacional I",
            "Psicología Social Avanzada",
            "Administración General",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Diseño Curricular II",
            "Sistema de Educación Especial I",
            "Administración de Personal I",
            "Orientación Vocacional II",
            "Desarrollo de Recursos Humanos I",
            "Elaboración de Pruebas Industriales",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Sistema de Educación Especial II",
            "Administración de Personal II",
            "Desarrollo de Recursos Humanos II",
            "Análisis de la Conducta del Consumidor",
            "Seminario de Investigación",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-administracion-y-estrategias-de-negocios",
      nombre: "Licenciatura en Administración y Estrategias de Negocios",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/adm-negocios.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20232308",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en dirección empresarial, finanzas, planeación estratégica y desarrollo de proyectos de negocio con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Sábado: 8:00 a.m. a 3:30 p.m.",
            "Domingo: 8:00 a.m. a 3:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Microeconomía",
            "Fundamentos de Derecho",
            "Contabilidad I",
            "Administración I",
            "Fundamentos de Mercadotecnia",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Macroeconomía",
            "Derecho Mercantil",
            "Contabilidad II",
            "Administración II",
            "Mercadotecnia",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Economía Empresarial",
            "Derecho Laboral",
            "Contabilidad de Costos I",
            "Desarrollo Humano",
            "Probabilidad y Estadística",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Presupuestos",
            "Derecho Corporativo",
            "Contabilidad de Costos II",
            "Administración del Talento",
            "Matemáticas Financieras",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Diseño de Estructuras y Reingeniería de Procesos",
            "Innovación y Competitividad",
            "Análisis e Interpretación de Estados Financieros",
            "Administración de Sueldos y Salarios",
            "Investigación de Operaciones I",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Desarrollo de Emprendedores",
            "Informática",
            "Finanzas",
            "Relaciones Públicas",
            "Investigación de Operaciones II",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Calidad Aplicada a los Negocios",
            "Modelos de Decisión",
            "Impuestos",
            "Cultura Organizacional",
            "Planeación Estratégica",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Negocios Internacionales",
            "Administración de Proyectos",
            "Modelos de Logística",
            "Dirección y Liderazgo",
            "Administración Estratégica",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Ética, Responsabilidad Social y Desarrollo Sustentable",
            "Desarrollo y Evaluación de Proyectos",
            "Auditoría Administrativa",
            "Seminario de Titulación",
            "Aplicación de Plan de Negocios",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-ensenanza-del-ingles",
      nombre: "Licenciatura en Enseñanza del Inglés",
      nivel: "Licenciaturas",
      imagen: "/Ofertas-Educaticas/enseñanza-ingles.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "3 años académicos",
      detalleDuracion: "9 cuatrimestres o perfilación por experiencia",
      rvoe: "RVOE Federal 20232306",
      modalidades: ["Presencial", "En línea"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación profesional en docencia, lingüística, traducción y diseño instruccional del idioma inglés con validez oficial federal.",
      horarios: [
        {
          modalidad: "En línea",
          opciones: ["Por definir horario"],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,000.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Fundamentos de Comunicación",
            "Bases de la Pedagogía",
            "Lingüística I",
            "Historia de los Pueblos de Habla Inglesa",
            "Taller Integral de la Lengua Inglesa I",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Taller de Comunicación Oral y Escrita",
            "Psicología Evolutiva",
            "Lingüística II",
            "Filosofía de la Educación",
            "Taller Integral de la Lengua Inglesa II",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Fonética de la Lengua Inglesa",
            "Psicología del Aprendizaje",
            "Elementos del Lenguaje I",
            "Teorías de la Comunicación",
            "Taller Integral de la Lengua Inglesa III",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Desarrollo de Habilidades de Lecto Escritura en Inglés",
            "Neurociencias Aplicadas a la Educación",
            "Elementos del Lenguaje II",
            "Teoría de la Adquisición de Lenguas",
            "Taller Integral de la Lengua Inglesa IV",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Desarrollo de Habilidades de Audición y Expresión Oral en Inglés",
            "Didáctica General",
            "Gramática de la Lengua Inglesa",
            "Lexicología del Inglés",
            "Taller Integral de la Lengua Inglesa V",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Estrategias para la Enseñanza de las Destrezas Orales y Escritas",
            "Métodos para la Enseñanza en Lenguas",
            "Informática",
            "Fundamentos de la Traducción",
            "Taller Integral de la Lengua Inglesa VI",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Diferentes Modelos de Formación",
            "Diseño Curricular",
            "Traducción Escrita del Inglés I",
            "Diseño Instruccional",
            "Taller Integral de la Lengua Inglesa VII",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Seminario de Tesis I",
            "Innovación Educativa y Creatividad",
            "Traducción Escrita del Inglés II",
            "Herramientas de Evaluación del Aprendizaje",
            "Taller Integral de la Lengua Inglesa VIII",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Seminario de Tesis II",
            "Redes Sociales y Educación",
            "Calidad en el Proceso Educativo",
            "Ética",
            "Interpretación Simultánea del Inglés",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-ingenieria-en-software-y-sistemas",
      nombre: "Licenciatura en Ingeniería en Software y Sistemas",
      nivel: "Ingenierías",
      imagen: "/Ofertas-Educaticas/software.png",
      campus: "Campus Centenario",
      direccionCampus:
        "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      duracion: "3 años",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20192274",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación en desarrollo de software, redes, bases de datos, seguridad informática e inteligencia artificial con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Lunes a Viernes: 8:00 a.m. a 10:00 a.m.",
            "Domingo: 8:00 a.m. a 3:00 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,600.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Álgebra",
            "Taller de Expresión Oral y Escrita",
            "Probabilidad y Estadística",
            "Física",
            "Computación para Ingenieros",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Cálculo Diferencial e Integral",
            "Mecánica para Ingeniería",
            "Electrónica Digital",
            "Estructura y Programación de Computadoras",
            "Algoritmo y Estructura de Datos",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Análisis de Circuitos Electrónicos",
            "Base de Datos I",
            "Lenguajes de Programación I",
            "Matemáticas Discretas",
            "Métodos Numéricos",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Programación Orientada a Objetos I",
            "Base de Datos II",
            "Lenguajes de Programación II",
            "Fundamentos de Redes",
            "Análisis de Sistemas y Señales",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Programación Orientada a Objetos II",
            "Sistemas Operativos I",
            "Administración para Ingeniería",
            "Redes Computacionales I",
            "Diseño de Modelos Estadísticos Computacionales",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Diseño de Sistemas Digitales",
            "Sistemas Operativos II",
            "Programación Web",
            "Redes Computacionales II",
            "Ingeniería de Software",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Microcomputadoras",
            "Sistemas de Comunicaciones",
            "Administración de Redes",
            "Arquitectura de Computadoras",
            "Lenguajes Formales y Autómatas",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Sistemas de Calidad",
            "Derecho Informático",
            "Seguridad Informática I",
            "Programación de Móviles",
            "Compiladores",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Administración de Proyectos de Software",
            "Inteligencia Artificial",
            "Seguridad Informática II",
            "Seminario de Titulación",
            "Ética Profesional",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-ingenieria-industrial",
      nombre: "Licenciatura en Ingeniería Industrial",
      nivel: "Ingenierías",
      imagen: "/Ofertas-Educaticas/industrial.png",
      campus: "Campus Centenario",
      direccionCampus:
        "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      duracion: "3 años",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20192275",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación en optimización de procesos, sistemas de producción, control de calidad, logística e Industria 4.0 con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Sábado: 8:00 a.m. a 3:00 p.m.",
            "Domingo: 8:00 a.m. a 3:00 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,600.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Fundamentos de Contabilidad",
            "Introducción a la Ingeniería Industrial",
            "Lógica Computacional",
            "Metodología de la Investigación",
            "Álgebra Lineal",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Dibujo de Planos Asistido por Computadora",
            "Medición de Procedimientos de Trabajo",
            "Principios de Calidad",
            "Estática",
            "Cálculo Integral",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Metrología Industrial",
            "Teoría de la Administración",
            "Mecánica",
            "Derecho Laboral",
            "Cálculo Diferencial y Vectorial",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Bases de Datos",
            "Microeconomía",
            "Probabilidad y Estadística",
            "Gestión del Talento Humano",
            "Termodinámica",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Investigación de Operaciones I",
            "Macroeconomía",
            "Circuitos Eléctricos",
            "Costos de Producción",
            "Materiales Industriales",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Investigación de Operaciones II",
            "Control de Calidad",
            "Sistemas de Producción",
            "Diseño y Estudio del Trabajo",
            "Administración de Inventarios",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Sistemas de Manufactura",
            "Distribución de Plantas",
            "Sistema de Logística Industrial",
            "Salud Ocupacional",
            "Industria 4.0",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Ergonomía",
            "Ingeniería de Manufactura",
            "Mantenimiento Industrial",
            "Automatización Industrial",
            "Innovación y Transferencia Tecnológica",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Finanzas para Ingeniería",
            "Liderazgo, Negociación y Toma de Decisiones",
            "Manufactura Asistida por Computadoras",
            "Ética Profesional",
            "Planificación y Gestión de Proyectos",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-ingenieria-mecanica-y-electronica-automotriz-equivalencia",
      nombre:
        "Licenciatura en Ingeniería Mecánica y Electrónica Automotriz (Equivalencia para Técnicos)",
      nivel: "Ingenierías",
      imagen: "/Ofertas-Educaticas/equivalencia-automotriz.png",
      campus: "Campus Centenario",
      direccionCampus:
        "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      duracion: "2 años",
      detalleDuracion: "6 cuatrimestres + 1 año de servicio social profesional",
      rvoe: "RVOE Federal 20232307",
      modalidades: ["Presencial"],
      resumen:
        "Programa de equivalencia para técnicos en el área automotriz enfocado en mecánica, electrónica, inyección, diagnóstico vehicular y automatización industrial.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Sábado: 8:00 a.m. a 1:30 p.m.",
            "Domingo: 8:00 a.m. a 1:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,200.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,350.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Álgebra",
            "Fundamentos de Diseño, Física y Calor",
            "Administración y Contabilidad de Taller Automotriz",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Geometría y Trigonometría",
            "Estática y Dinámica",
            "Diseño de Elemento de Maquinaria",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Cálculo Diferencial e Integral",
            "Trigonometría Aplicada",
            "Química de Proceso y Combustión de Híbridos",
            "Taller de Transmisiones",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Control Estadístico, Calidad y Normativa Aplicada a la Industria Automotriz",
            "Automatización Industrial y Sistemas de Control Automático",
            "Taller de Ajustes y Afinación de Motor Automotriz",
            "Taller de Diagnóstico y Control de Contaminación Vehicular",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Ciencia y Resistencia de Materiales",
            "Ergonomía y Metrología Avanzada",
            "Dinámica de Maquinaria",
            "Máquinas Eléctricas e Inyección Electrónica",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Electrónica Básica, Electrónica Digital y Electricidad de Inyección Automotriz",
            "Tecnología Mecánica I y II",
            "Proceso de Manufactura, Manufactura Esbelta y Coaching Empresarial, Emprendimiento y Liderazgo",
            "Seminario de Investigación I y II",
          ],
        },
      ],
    },
    {
      slug: "licenciatura-en-ingenieria-mecanica-automotriz-y-motocicletas",
      nombre: "Licenciatura en Ingeniería Mecánica Automotriz y Motocicletas",
      nivel: "Ingenierías",
      imagen: "/Ofertas-Educaticas/ingenieria-mecanica.png",
      campus: "Campus Centenario",
      direccionCampus:
        "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      duracion: "3 años",
      detalleDuracion: "9 cuatrimestres",
      rvoe: "RVOE Federal 20230845",
      modalidades: ["Presencial"],
      notaEgreso: "Al egresar tramitamos certificado, título y cédula.",
      resumen:
        "Formación en mecánica automotriz, sistemas eléctricos y electrónicos, diagnóstico vehicular, autotrónica e industria automotriz con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Sábado: 8:00 a.m. a 3:00 p.m.",
            "Domingo: 8:00 a.m. a 3:00 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$1,600.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$1,500.00" },
        { concepto: "Mensualidad", monto: "$2,600.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Cuatrimestre",
          materias: [
            "Álgebra",
            "Fundamentos de Física",
            "Fundamentos de Diseño",
            "Historia y Evolución del Automóvil",
            "Administración y Contabilidad",
          ],
        },
        {
          periodo: "2° Cuatrimestre",
          materias: [
            "Geometría y Trigonometría",
            "Estática y Dinámica",
            "Diseño de Elemento de Maquinaria",
            "Teoría del Automóvil",
            "Taller de Chasis",
          ],
        },
        {
          periodo: "3° Cuatrimestre",
          materias: [
            "Cálculo Diferencial e Integral",
            "Termodinámica Aplicada",
            "Electrónica Básica",
            "Química",
            "Taller de Electricidad Automotriz",
          ],
        },
        {
          periodo: "4° Cuatrimestre",
          materias: [
            "Métodos Numéricos",
            "Mecánica Clásica",
            "Control de Contaminación Vehicular",
            "Procesos Químicos y Combustión",
            "Taller de Ajuste de Motor Automotriz",
          ],
        },
        {
          periodo: "5° Cuatrimestre",
          materias: [
            "Ciencia y Resistencia de Materiales",
            "Mecánica de Fluidos",
            "Dinámica de Maquinaria",
            "Máquinas Eléctricas",
            "Taller de Afinación de Motor Automotriz",
          ],
        },
        {
          periodo: "6° Cuatrimestre",
          materias: [
            "Materiales",
            "Tecnología Mecánica I y II",
            "Ergonomía",
            "Mediciones Eléctricas",
            "Taller de Diagnóstico Automotriz",
          ],
        },
        {
          periodo: "7° Cuatrimestre",
          materias: [
            "Probabilidad y Estadística",
            "Procesos de Manufactura",
            "Transferencia de Calor",
            "Automatización Industrial",
            "Taller de Inyección Electrónica",
          ],
        },
        {
          periodo: "8° Cuatrimestre",
          materias: [
            "Electrónica Digital Automotriz",
            "Normatividad Aplicada a la Industria Automotriz",
            "Vehículos Híbridos",
            "Administración de Proyectos",
            "Taller de Transmisiones",
          ],
        },
        {
          periodo: "9° Cuatrimestre",
          materias: [
            "Sistema de Control Automático",
            "Emprendedurismo",
            "Calidad Aplicada a la Industria Automotriz",
            "Seminario de Investigación I y II",
            "Taller de Autotrónica",
          ],
        },
      ],
    },
    {
      slug: "diplomado-mecanica-automotriz-y-motocicleta",
      nombre: "Diplomado en Mecánica Automotriz y Motocicleta",
      nivel: "TSU y Diplomados",
      imagen: "/Ofertas-Educaticas/diplomado-mecanica.png",
      campus: "Campus Centenario",
      direccionCampus:
        "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      duracion: "6 meses",
      detalleDuracion: "4 módulos trimestrales",
      modalidades: ["Presencial"],
      notaEgreso: "Se entrega diploma con valor curricular de 400 horas.",
      resumen:
        "Formación práctica presencial en mecánica automotriz y de motocicletas con diploma de valor curricular de 400 horas.",
      horarios: [
        {
          modalidad: "Presencial",
          opciones: [
            "Domingo: 8:00 a.m. a 11:00 a.m.",
            "Domingo: 12:00 p.m. a 3:00 p.m.",
          ],
        },
      ],
      requisitos: [
        "Edad mínima 15 años",
        "Acta de nacimiento original y actualizada + 2 copias",
        "CURP original y 2 copias",
        "2 copias de INE (en caso de ser mayor de edad)",
        "2 copias de comprobante de domicilio",
        "Certificado del último grado de estudios (mayores de edad)",
      ],
      costos: [
        { concepto: "Inscripción", monto: "$500.00" },
        { concepto: "Mensualidad", monto: "$2,200.00" },
        { concepto: "Seguro estudiante", monto: "$400.00" },
        { concepto: "Credencial estudiante", monto: "$150.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
    },
    {
      slug: "preparatoria-18-mas",
      nombre: "Preparatoria 18+",
      nivel: "Preparatoria y Bachillerato",
      imagen: "/Ofertas-Educaticas/prepa18.png",
      campus: "Campus Centro",
      direccionCampus: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      duracion: "12 semanas",
      detalleDuracion: "4 horas, 1 vez a la semana",
      rvoe: "Avalados por la SEG",
      modalidades: ["Presencial", "En línea"],
      notaEgreso:
        "Al egresar tramitamos certificado con validez oficial y federal.",
      resumen:
        "Programa acelerado de preparatoria para adultos (18+) en modalidad presencial o en línea, avalado por la SEG y con validez oficial federal.",
      horarios: [
        {
          modalidad: "Presencial y En línea",
          opciones: [
            "Miércoles: 6:00 p.m. a 8:45 p.m.",
            "Sábado: 8:00 a.m. a 12:00 p.m.",
            "Domingo: 9:00 a.m. a 1:00 p.m.",
            "Martes y Jueves: 9:00 a.m. a 1:00 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de secundaria original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
      ],
      costos: [
        {
          concepto: "Inscripción (incluye material didáctico)",
          monto: "$900.00",
        },
        { concepto: "12 pagos semanales", monto: "$500.00" },
        { concepto: "Certificación", monto: "$4,000.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
    },
    {
      slug: "maestria-en-gestion-y-administracion-de-servicios-de-salud",
      nombre: "Maestría en Gestión y Administración de Servicios de Salud",
      nivel: "Especialidades y Posgrados",
      imagen: "/Ofertas-Educaticas/maestria-adm-salud.png",
      campus: "Online / León, Gto.",
      direccionCampus:
        "Clases en tiempo real con sesiones presenciales en León, Gto.",
      duracion: "1 año y 4 meses",
      detalleDuracion: "4 cuatrimestres",
      rvoe: "RVOE Federal 20221445",
      modalidades: ["Semipresencial Sabatina", "Online en tiempo real"],
      resumen:
        "Posgrado orientado a la dirección, gestión y administración estratégica de instituciones y servicios de salud en modalidad semipresencial con clases en tiempo real.",
      horarios: [
        {
          modalidad: "Semipresencial Sabatina",
          opciones: [
            "Sábados: 8:00 a.m. a 2:30 p.m.",
            "Clases virtuales con cierres y retroalimentación en sesiones presenciales (1 sesión presencial cada 2 o 4 meses, según calendario académico).",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de licenciatura original",
        "Título de licenciatura",
        "Cédula profesional",
        "Constancia laboral",
        "Copia de comprobante de domicilio",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "Currículum Vitae actualizado",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Inscripción", monto: "$2,500.00" },
        { concepto: "Reinscripción cuatrimestral", monto: "$2,000.00" },
        { concepto: "Mensualidad", monto: "$3,500.00" },
        { concepto: "Titulación generacional", monto: "$32,000.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
    },
    {
      slug: "preparatoria-general-laboratorios-especializados",
      nombre: "Preparatoria General + Laboratorios Especializados",
      nivel: "Preparatoria y Bachillerato",
      imagen: "/Ofertas-Educaticas/bachilleratoo.png",
      campus: "Campus Cuba",
      direccionCampus:
        "Calle República de Cuba #201, Colonia Bellavista, León, Gto.",
      duracion: "3 años",
      detalleDuracion: "6 semestres",
      rvoe: "Avalados por la SEG · CCT 11PBH0346Q",
      modalidades: ["Presencial"],
      notaEgreso:
        "Al egresar tramitamos certificado + constancia con valor curricular de formación de laboratorios especializados y/o constancia de formación académica con énfasis en salud.",
      resumen:
        "Bachillerato general presencial avalado por la SEG con laboratorios especializados y formación académica con énfasis en el área de la salud.",
      horarios: [
        {
          modalidad: "Presencial (Lunes a Viernes)",
          opciones: [
            "Matutino: 8:00 a.m. a 1:30 p.m.",
            "Vespertino: 2:00 p.m. a 7:30 p.m.",
          ],
        },
      ],
      requisitos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE de papá o tutor",
        "Certificado de secundaria original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya el tipo de sangre",
      ],
      costos: [
        { concepto: "Ficha", monto: "$500.00" },
        { concepto: "Examen de admisión", monto: "$300.00" },
        {
          concepto:
            "Inscripción (incluye credencial inteligente y seguro estudiantil del 1er. año)",
          monto: "$2,000.00",
        },
        { concepto: "Reinscripción semestral", monto: "$2,000.00" },
        { concepto: "Mensualidad", monto: "$1,700.00" },
      ],
      fechasPago: [
        "01 al 05 de cada mes: pago de colegiatura / reinscripción correspondiente.",
        "06 al 15 de cada mes: pago de colegiatura con cargo del 5% por pago tardío.",
        "16 en adelante: pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      ],
      planEstudios: [
        {
          periodo: "1° Semestre",
          materias: [
            "Matemáticas I",
            "Química I",
            "Ética I",
            "Metodología de la Investigación",
            "Taller de Lectura y Redacción I",
            "Inglés I",
            "Informática I",
            "Actividades Culturales y Deportivas I",
          ],
        },
        {
          periodo: "2° Semestre",
          materias: [
            "Matemáticas II",
            "Química II",
            "Ética II",
            "Introducción a las Ciencias Sociales",
            "Taller de Lectura y Redacción II",
            "Inglés II",
            "Informática II",
            "Actividades Culturales y Deportivas II",
          ],
        },
        {
          periodo: "3° Semestre",
          materias: [
            "Matemáticas III",
            "Biología I",
            "Física I",
            "Historia de México I",
            "Literatura I",
            "Inglés III",
            "Derechos Humanos y Salud",
            "Bases Anatómicas y Fisiológicas para la Educación en la Salud",
            "Orientación Educativa I",
          ],
        },
        {
          periodo: "4° Semestre",
          materias: [
            "Matemáticas IV",
            "Biología II",
            "Física II",
            "Historia de México II",
            "Literatura II",
            "Inglés IV",
            "Habilidades Socioemocionales y la Práctica de la Salud",
            "Prestadores de Servicio en el Área de la Salud",
            "Orientación Educativa II",
          ],
        },
        {
          periodo: "5° Semestre",
          materias: [
            "Geografía",
            "Estructura Socioeconómica de México",
            "Ciencias de la Salud I",
            "Temas Selectos de Biología I",
            "Temas Selectos de Física I",
            "Temas Selectos de Química I",
            "Alimentación y Vida Saludable",
            "Promoción de la Salud Comunitaria",
            "Orientación Vocacional",
          ],
        },
        {
          periodo: "6° Semestre",
          materias: [
            "Filosofía",
            "Ecología y Medio Ambiente",
            "Historia Universal Contemporánea",
            "Ciencia y Salud II",
            "Temas Selectos de Biología II",
            "Temas Selectos de Física II",
            "Temas Selectos de Química II",
            "Salud Sexual y Reproductiva",
            "Estrategias para la Promoción de la Salud",
            "Orientación Profesional",
          ],
        },
      ],
    },
  ] as ProgramaEducativo[],
};
