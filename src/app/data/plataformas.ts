export interface ManualPlataforma {
  label: string;
  href: string;
}

export interface PlataformaItem {
  id: "moodle" | "saci" | "biblioteca";
  nombre: string;
  subtitulo: string;
  descripcion: string;
  href: string;
  cta: string;
  manuales?: readonly ManualPlataforma[];
}

export const plataformasData = {
  eyebrow: "Comunidad USAG",
  title: "Acceso a Plataformas",
  description:
    "Ingresa directamente a tus herramientas académicas, administrativas y de consulta.",
  items: [
    {
      id: "moodle",
      nombre: "Moodle",
      subtitulo: "Plataforma Académica",
      descripcion:
        "Consulta tus materias, descarga materiales de clase y entrega actividades en línea.",
      href: "https://plataformausag.usaguanajuato.edu.mx/login/index.php",
      cta: "Ir a Moodle",
      manuales: [
        {
          label: "Manual Estudiantes (PDF)",
          href: "/Manual de Usuario de Moodle para Estudiantes.pdf",
        },
        {
          label: "Manual Docentes (PDF)",
          href: "/Manual de Usuario de Moodle para Docentes.pdf",
        },
      ],
    },
    {
      id: "saci",
      nombre: "SACI",
      subtitulo: "ERP Institucional",
      descripcion:
        "Gestiona tu historial académico, consulta calificaciones y trámites escolares.",
      href: "https://saciusag.com.mx/auth/v2/login",
      cta: "Ingresar a SACI",
    },
    {
      id: "biblioteca",
      nombre: "Biblioteca Digital",
      subtitulo: "Acervo Virtual",
      descripcion:
        "Accede a libros electrónicos, bibliografía especializada y recursos de apoyo para tus materias.",
      href: "http://usag.bibliotecavirtual.net/",
      cta: "Explorar biblioteca",
    },
  ] as readonly PlataformaItem[],
};
