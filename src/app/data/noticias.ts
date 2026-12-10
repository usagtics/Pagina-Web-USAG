export interface Noticia {
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string[];
  fecha: string;
  categoria: string;
  imagen: string;
}

export const noticiasData = {
  eyebrow: "Comunidad USAG",
  title: "Noticias y Eventos",
  cta: {
    label: "Ver todas las noticias",
    href: "/noticias",
  },
  items: [
    {
      slug: "desayuno-docentes-fin-de-ano-2025",
      titulo: "Desayuno para Docentes USAG fin de año 2025",
      resumen:
        "El martes 17 de diciembre tuvimos la visita de nuestra plantilla docente de Universidad San Andrés de Guanajuato para celebrar el cierre de año.",
      contenido: [
        "El martes 17 de diciembre del presente año, tuvimos la visita de nuestra plantilla docente de Universidad San Andrés de Guanajuato, nos acompañaron maestros de las carreras de Radiología, Enfermería, Especialidades de Enfermería, Ingeniería Automotriz y Electromecánica; así como de la Prepa USAG.",
        "Todos disfrutamos momentos de agradable convivencia, regalos y un delicioso desayuno que nos trajo el Viajero del Centro.",
      ],
      fecha: "17 Dic 2025",
      categoria: "Comunidad",
      imagen: "/noticias/desayuno_maestros_usag_2024.jpg",
    },
    {
      slug: "graduacion-enfermeria-dic-2025",
      titulo: "Graduación Enfermería 12 Dic 2025",
      resumen:
        "Celebramos el egreso de una nueva generación de profesionales de Enfermería, reconociendo su vocación de servicio y dedicación académica.",
      contenido: [
        "El pasado 12 de diciembre celebramos con orgullo la ceremonia de graduación de nuestra nueva generación de egresados de Enfermería en la Universidad San Andrés de Guanajuato.",
        "Acompañados por sus familias, docentes y autoridades académicas, nuestros graduados cerraron una etapa llena de prácticas clínicas, esfuerzo constante y aprendizaje humano. Su entrega y vocación de servicio son el reflejo de los valores que promovemos en cada campus.",
        "Les deseamos el mayor de los éxitos en su camino profesional al cuidado de la salud. ¡Muchas felicidades, egresados USAG!",
      ],
      fecha: "12 Dic 2025",
      categoria: "Graduaciones",
      imagen: "/noticias/graduacion-enfermeria-dic2025.jpg",
    },
    {
      slug: "usag-presente-en-el-jugueton",
      titulo: "USAG presente en el Juguetón",
      resumen: "Gracias por tanto amor, Comunidad USAG",
      contenido: [
        "¡Gracias por tanto amor, Comunidad USAG!",
        "Hoy queremos expresar nuestro más sincero agradecimiento a toda la comunidad de la Universidad San Andrés de Guanajuato, por sumarse con el corazón a esta noble causa.",
        "Gracias a su solidaridad y compromiso, logramos la donación y recaudación de más de 600 juguetes, los cuales el día de hoy fueron entregados en las instalaciones de TV Azteca – Juguetón, por representantes de nuestros alumnos y comunidad USAG.",
        "Cada juguete representa amor, esperanza y una sonrisa que llegará a quienes más lo necesitan. En nombre de todos, gracias por su generosidad y gran corazón.",
      ],
      fecha: "Dic 2025",
      categoria: "Responsabilidad Social",
      imagen: "/noticias/jugueton_USAG-2024.jpg",
    },
    {
      slug: "ceremonia-toma-de-protesta-radiologia",
      titulo: "Ceremonia de Toma de Protesta de Radiología",
      resumen:
        "¡Felicidades, egresados de Radiología USAG! Celebramos el esfuerzo, la disciplina y la pasión de quienes culminaron esta etapa profesional.",
      contenido: [
        "¡Felicidades, Egresados de Radiología USAG!",
        "Hoy celebramos el esfuerzo, la disciplina y la pasión de quienes decidieron darle luz al mundo a través de la imagen diagnóstica. Cada estudio, cada guardia, cada clase y cada sacrificio hoy se transforma en un logro que llevará su nombre muy alto. Ustedes son ejemplo de perseverancia y motivo de orgullo para toda la familia Universidad San Andrés de Guanajuato.",
        "Gracias por confiar en nosotros para acompañarlos en este camino.",
        "¡Que nada ni nadie les robe su sueño!",
        "Universidad San Andrés de Guanajuato",
      ],
      fecha: "Nov 2025",
      categoria: "Ciencias de la Salud",
      imagen: "/noticias/graduacion-radiologia-usag-nov2024.jpg",
    },
    {
      slug: "1er-olimpiada-conocimientos-automotrices",
      titulo: "1er Olimpiada de Conocimientos Automotrices USAG",
      resumen:
        "Estudiantes de Ingeniería en Mecánica Automotriz pusieron a prueba sus habilidades técnicas y trabajo en equipo en nuestra primera olimpiada.",
      contenido: [
        "Con gran entusiasmo se llevó a cabo la 1er Olimpiada de Conocimientos Automotrices USAG en Campus Centenario, un espacio diseñado para que nuestros estudiantes de Ingeniería en Mecánica Automotriz demostraran en la práctica lo aprendido en aula y taller.",
        "Durante la jornada, los equipos participantes enfrentaron retos de diagnóstico, mecánica y resolución técnica bajo tiempo límite, destacando por su compañerismo, precisión y dominio de las herramientas.",
        "Felicitamos a todos los alumnos participantes y a los docentes organizadores por impulsar actividades que fortalecen la formación práctica de nuestros futuros ingenieros.",
      ],
      fecha: "Nov 2025",
      categoria: "Ingenierías",
      imagen: "/noticias/olimpiadas-centenario-usag.jpg",
    },
    {
      slug: "dia-del-radiologo-2025",
      titulo: "Día del Radiólogo 2025",
      resumen:
        "Conmemoramos el Día del Radiólogo reconociendo la labor indispensable de nuestros docentes, estudiantes y egresados en el sector salud.",
      contenido: [
        "El 8 de noviembre conmemoramos el Día del Radiólogo reconociendo a nuestros docentes, estudiantes y egresados que desempeñan una labor clave en el diagnóstico médico y el cuidado de la salud.",
        "Durante la jornada se destacó la importancia de la actualización constante, la ética profesional y el trato humano hacia cada paciente, pilares fundamentales en la formación del área de Ciencias de la Salud de la Universidad San Andrés de Guanajuato.",
        "Agradecemos a toda nuestra comunidad de Radiología por poner en alto el nombre de la institución con su profesionalismo y entrega diaria.",
      ],
      fecha: "08 Nov 2025",
      categoria: "Ciencias de la Salud",
      imagen: "/noticias/diadelradiologo2025.jpg",
    },
  ] as Noticia[],
};
