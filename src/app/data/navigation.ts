export const siteConfig = {
  name: "Universidad San Andrés de Guanajuato",
  shortName: "USAG",
  logo: "/logo-usag-menu.png",
  description:
    "Formación profesional con rigor académico, enfoque práctico y validez oficial.",
  contact: {
    phone: "(477) 399 6169",
    email: "admisiones@usaguanajuato.edu.mx",
    address: "León, Guanajuato, México",
  },
};

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Oferta Educativa", href: "/oferta" },
  { label: "Admisiones", href: "/admisiones" },
  { label: "Becas", href: "/becas" },
  { label: "Contacto", href: "/contacto" },
];

export const footerColumns = [
  {
    title: "Institución",
    links: [
      { label: "Nosotros", href: "/nosotros" },
      { label: "Oferta Educativa", href: "/oferta" },
      { label: "Admisiones", href: "/admisiones" },
      { label: "Calculadora de Becas", href: "/becas" },
    ],
  },
  {
    title: "Comunidad",
    links: [
      { label: "Portal de Alumnos", href: "/alumnos" },
      { label: "Plataforma en Línea", href: "/campus-virtual" },
      { label: "Biblioteca Virtual", href: "/biblioteca" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
];

export const socialLinks = [
  {
    id: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/USAGTO",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/orgullousag",
  },
  {
    id: "tiktok",
    name: "TikTok",
    href: "https://www.tiktok.com/@usagleongto",
  },
] as const;

export const whatsappConfig = {
  phone: "477 399 6169",
  label: "Información",
  url: "https://wa.me/524773996169?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n",
};
