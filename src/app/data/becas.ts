import type { NivelEducativo } from "./oferta";

export type TipoBecaId = "academica" | "convenio" | "egresado" | "deportiva";

export interface TipoBeca {
  id: TipoBecaId;
  nombre: string;
  descripcion: string;
  requierePromedio: boolean;
  porcentajeFijo?: number;
}

export interface ReglaBeca {
  minPromedio: number;
  maxPromedio: number;
  porcentaje: number;
  etiqueta: string;
}

export interface DatosMensajeWhatsApp {
  nombre: string;
  correo: string;
  programa: string;
  nivel: string;
  campus: string;
  tipoBeca: string;
  porcentaje: number;
  promedio?: number;
  mensualidadFinal: number | null;
}

export const becasConfig = {
  hero: {
    eyebrow: "Apoyos Educativos",
    titulo: "Simulador de Becas USAG",
    descripcion:
      "Calcula de forma inmediata el porcentaje de beca que puedes obtener según el tipo de apoyo y el programa de tu interés.",
    imagenFondo: "/Becas/hero.jpg",
  },

  tiposBeca: [
    {
      id: "academica",
      nombre: "Beca Académicas (Es un ejemplo)",
      descripcion: "Según tu promedio general del último grado de estudios.",
      requierePromedio: true,
    },
    {
      id: "convenio",
      nombre: "Beca Conveniop (Es un ejemplo)",
      descripcion:
        "Para colaboradores y familiares de empresas o instituciones con convenio.",
      requierePromedio: false,
      porcentajeFijo: 25,
    },
    {
      id: "egresado",
      nombre: "Beca Egresado / Continuidad (Es un ejemplo)",
      descripcion:
        "Para egresados USAG que continúan con otro nivel educativo.",
      requierePromedio: false,
      porcentajeFijo: 20,
    },
    {
      id: "deportiva",
      nombre: "Beca Deportiva / Cultural (Es un ejemplo)",
      descripcion:
        "Apoyo sujeto a evaluación y participación en equipos representativos.",
      requierePromedio: false,
      porcentajeFijo: 15,
    },
  ] as TipoBeca[],

  reglasGenerales: [
    {
      minPromedio: 9.5,
      maxPromedio: 10.0,
      porcentaje: 40,
      etiqueta: "Excelencia Académica",
    },
    {
      minPromedio: 9.0,
      maxPromedio: 9.49,
      porcentaje: 30,
      etiqueta: "Alto Desempeño",
    },
    {
      minPromedio: 8.5,
      maxPromedio: 8.99,
      porcentaje: 20,
      etiqueta: "Mérito Académico",
    },
    {
      minPromedio: 8.0,
      maxPromedio: 8.49,
      porcentaje: 10,
      etiqueta: "Apoyo Académico",
    },
  ] as ReglaBeca[],

  reglasPorNivel: {} as Partial<Record<NivelEducativo, ReglaBeca[]>>,

  programasExcluidos: ["preparatoria-18-mas"] as string[],

  aplicaEnInscripcion: false,

  notaLegal:
    "Cálculo meramente informativo. El porcentaje final de beca está sujeto a validación de documentos oficiales, disponibilidad y reglamento vigente de becas USAG.",
};

export function calcularBeca(
  tipoId: TipoBecaId,
  promedio: number,
  nivel: NivelEducativo,
): { porcentaje: number; etiqueta: string } {
  const tipo = becasConfig.tiposBeca.find((t) => t.id === tipoId);

  if (!tipo) {
    return { porcentaje: 0, etiqueta: "Sin beca" };
  }

  if (!tipo.requierePromedio) {
    return {
      porcentaje: tipo.porcentajeFijo ?? 0,
      etiqueta: tipo.nombre,
    };
  }

  const reglas =
    becasConfig.reglasPorNivel[nivel] ?? becasConfig.reglasGenerales;
  const regla = reglas.find(
    (r) => promedio >= r.minPromedio && promedio <= r.maxPromedio,
  );

  return regla
    ? { porcentaje: regla.porcentaje, etiqueta: regla.etiqueta }
    : { porcentaje: 0, etiqueta: "Sin beca académica" };
}

export function extraerMensualidad(
  costos: { concepto: string; monto: string }[],
): number | null {
  const item = costos.find((c) =>
    c.concepto.toLowerCase().includes("mensualidad"),
  );
  if (!item) return null;
  const numero = parseFloat(item.monto.replace(/[^0-9.]/g, ""));
  return Number.isNaN(numero) ? null : numero;
}

export function construirMensajeWhatsApp(datos: DatosMensajeWhatsApp): string {
  const formatoMXN = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  });

  const lineas = [
    "Hola, acabo de usar el Simulador de Becas USAG y me gustaría iniciar mi proceso de admisión:",
    "",
    `• Nombre: ${datos.nombre}`,
    `• Correo: ${datos.correo}`,
    "",
    `• Programa: ${datos.programa}`,
    `• Nivel y Sede: ${datos.nivel} (${datos.campus})`,
    `• Tipo de beca: ${datos.tipoBeca} (${datos.porcentaje}%)`,
    ...(datos.promedio !== undefined
      ? [`• Promedio: ${datos.promedio.toFixed(1)}`]
      : []),
    ...(datos.mensualidadFinal !== null
      ? [`• Mensualidad estimada: ${formatoMXN.format(datos.mensualidadFinal)}`]
      : []),
  ];

  return lineas.join("\n");
}
