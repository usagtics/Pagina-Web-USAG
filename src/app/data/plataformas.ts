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
        "Consulta tus materias, descarga materiales de clase, entrega actividades en linea",
      href: "https://plataformausag.usaguanajuato.edu.mx/login/index.php",
      cta: "Ir a Moodle",
    },
    {
      id: "saci",
      nombre: "SACI",
      subtitulo: "ERP Institucional",
      descripcion:
        "Gestiona tu historial académico, consulta calificaciones, y trámites escolares.",
      href: "https://saciusag.com.mx/auth/v2/login",
      cta: "Ingresar a SACI",
    },
    {
      id: "biblioteca",
      nombre: "Biblioteca Digital",
      subtitulo: "Acervo Virtual",
      descripcion:
        "Accede a libros electrónicos, bibliografía especializada y recursos de apoyo para tus materiass.",
      href: "http://usag.bibliotecavirtual.net/",
      cta: "Explorar biblioteca",
    },
  ] as const,
};
