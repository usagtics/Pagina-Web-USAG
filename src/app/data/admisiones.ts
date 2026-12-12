export interface PasoAdmision {
  numero: string;
  titulo: string;
  descripcion: string;
}

export interface RequisitoNivel {
  id: string;
  nivel: string;
  nota?: string;
  documentos: string[];
}

export interface CampusAdmision {
  nombre: string;
  direccion: string;
  horarioAtencion: string;
  programasDestacados: string;
  mapsUrl: string;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export const admisionesData = {
  hero: {
    eyebrow: "Admisiones USAG",
    titulo: "Inicia tu formación profesional con nosotros",
    descripcion:
      "Conoce los pasos, requisitos por nivel educativo, políticas de pago y sedes disponibles para completar tu proceso de inscripción.",
    imagenFondo: "/admisiones.png",
    ctaPrimario: {
      label: "Ver oferta educativa",
      href: "/oferta",
    },
  },
  pasos: [
    {
      numero: "01",
      titulo: "Elige tu programa",
      descripcion:
        "Explora nuestra oferta educativa y selecciona el nivel, modalidad y horario que mejor se adapte a tus metas.",
    },
    {
      numero: "02",
      titulo: "Reúne tu documentación",
      descripcion:
        "Prepara tus documentos originales y copias según el nivel académico al que deseas ingresar.",
    },
    {
      numero: "03",
      titulo: "Acude a campus o contáctanos",
      descripcion:
        "Entrega tu expediente en el campus correspondiente y realiza el pago de ficha e inscripción.",
    },
    {
      numero: "04",
      titulo: "Recibe tu horario e inicia",
      descripcion:
        "Te entregamos tu credencial, horario oficial y accesos para comenzar clases en la fecha de inicio.",
    },
  ] as PasoAdmision[],

  requisitosPorNivel: [
    {
      id: "preparatoria",
      nivel: "Preparatoria y Bachillerato",
      nota: "En Preparatoria General (menores de edad), la copia de INE corresponde al padre o tutor.",
      documentos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE (del aspirante o padre/tutor según el programa)",
        "Certificado de secundaria original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre (aplica para modalidad escolarizada)",
      ],
    },
    {
      id: "licenciaturas",
      nivel: "Licenciaturas e Ingenierías",
      documentos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "2 copias de comprobante de domicilio",
        "Certificado médico que incluya tipo de sangre",
      ],
    },
    {
      id: "equivalencias",
      nivel: "Equivalencias (Técnicos y Auxiliares)",
      nota: "Aplica para programas de revalidación en Enfermería e Ingeniería Automotriz.",
      documentos: [
        "Documentación base de ingreso (Acta, CURP, INE, comprobante de domicilio y certificado médico)",
        "Certificado de bachillerato original + 2 copias",
        "8 fotografías tamaño infantil blanco y negro (fondo blanco, camisa blanca, papel mate autoadherible)",
        "Comprobación de estudios técnicos o de Auxiliar de Enfermería (Kardex / historial académico)",
        "Certificado emitido por la Red CONOCER o institución reconocida por la SEP",
      ],
    },
    {
      id: "posgrados",
      nivel: "Especialidades y Posgrados",
      documentos: [
        "Acta de nacimiento original y actualizada + 2 copias",
        "2 copias de CURP",
        "2 copias de INE",
        "Certificado de estudios de licenciatura (original y 2 copias)",
        "Título y cédula profesional de licenciatura (original y 2 copias)",
        "Constancia laboral vigente",
        "2 copias de comprobante de domicilio y fotografías (según programa)",
        "Currículum Vitae actualizado (aplica para Maestría)",
      ],
    },
  ] as RequisitoNivel[],

  politicasPago: {
    titulo: "Fechas de pago posteriores al ingreso",
    descripcion:
      "Nuestras colegiaturas mantienen un calendario mensual claro para facilitar tu planeación financiera:",
    reglas: [
      {
        periodo: "Del 01 al 05 de cada mes",
        detalle:
          "Pago de colegiatura o reinscripción correspondiente sin recargos.",
      },
      {
        periodo: "Del 06 al 15 de cada mes",
        detalle: "Pago de colegiatura con cargo del 5% por pago tardío.",
      },
      {
        periodo: "Del 16 en adelante",
        detalle: "Pago de colegiatura + 5% de recargo + $20.00 pesos diarios.",
      },
    ],
  },

  campus: [
    {
      nombre: "Campus Centro",
      direccion: "Calle Portal Hidalgo #5, Zona Centro, León, Gto.",
      horarioAtencion: "Lunes a Sábado (consultar horario en sede)",
      programasDestacados: "Licenciaturas, Preparatoria 18+ y Diplomados",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Calle+Portal+Hidalgo+5+Zona+Centro+Leon+Gto",
    },
    {
      nombre: "Campus Centenario",
      direccion: "Calle Centenario #345-D, Colonia San Miguel, León, Gto.",
      horarioAtencion: "Lunes a Domingo (consultar horario en sede)",
      programasDestacados: "Ingenierías y Diplomados Automotrices",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Calle+Centenario+345-D+San+Miguel+Leon+Gto",
    },
    {
      nombre: "Campus Cuba",
      direccion: "Calle República de Cuba #201, Colonia Bellavista, León, Gto.",
      horarioAtencion: "Lunes a Sábado (consultar horario en sede)",
      programasDestacados:
        "Preparatoria General, Bachillerato Tecnológico y Diplomados",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Calle+Republica+de+Cuba+201+Bellavista+Leon+Gto",
    },
    {
      nombre: "Campus Veracruz",
      direccion: "Calle Veracruz #404, Colonia Arbide, León, Gto.",
      horarioAtencion: "Lunes a Domingo (consultar horario en sede)",
      programasDestacados:
        "Licenciatura en Enfermería y Especialidades en Salud",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Calle+Veracruz+404+Arbide+Leon+Gto",
    },
  ] as CampusAdmision[],

  faqs: [
    {
      pregunta: "¿Los programas cuentan con validez oficial?",
      respuesta:
        "Sí. Nuestras licenciaturas, ingenierías, especialidades y maestrías cuentan con RVOE Federal, y nuestros programas de preparatoria están avalados por la SEG. Al egresar te acompañamos en el trámite de certificado, título y cédula.",
    },
    {
      pregunta: "¿Cómo funcionan los programas de equivalencia?",
      respuesta:
        "Si ya cuentas con estudios técnicos o certificación de Auxiliar en Enfermería (Red CONOCER o SEP), puedes revalidar los primeros cuatrimestres y concluir tu bachillerato técnico o licenciatura en menos tiempo.",
    },
    {
      pregunta: "¿Puedo estudiar y trabajar al mismo tiempo?",
      respuesta:
        "Sí. Contamos con horarios entre semana (matutino y vespertino), sabatinos, dominicales y modalidades semipresenciales o en línea, dependiendo del programa que elijas.",
    },
    {
      pregunta: "¿Cómo puedo conocer los costos exactos de una carrera?",
      respuesta:
        "En nuestra sección de Oferta Educativa puedes entrar al detalle de cada programa para consultar ficha, inscripción, reinscripción, mensualidad, seguro y credencial.",
    },
  ] as PreguntaFrecuente[],

  contacto: {
    titulo: "¿Tienes dudas sobre tu inscripción?",
    descripcion:
      "Un asesor de admisiones puede orientarte sobre requisitos, equivalencias, becas disponibles y fechas de inicio.",
  },
};
