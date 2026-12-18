export interface ArticuloReglamento {
  articulo: string;
  descripcion: string;
}

export interface PoliticaItem {
  id: string;
  numero: string;
  titulo: string;
  introduccion?: string;
  puntos?: string[];
  notas?: string[];
  fundamento?: string;
  destacado?: boolean;
}

export const ARTICULOS_REGLAMENTO: ArticuloReglamento[] = [
  {
    articulo: "Artículo 12",
    descripcion:
      "El alumno debe cubrir los derechos y cuotas correspondientes para formalizar su inscripción.",
  },
  {
    articulo: "Artículos 22 al 30",
    descripcion: "Regulan las bajas administrativas y académicas.",
  },
  {
    articulo: "Artículo 24",
    descripcion:
      "Para solicitar baja administrativa voluntaria el alumno debe encontrarse al corriente en sus obligaciones económicas y presentar solicitud por escrito.",
  },
  {
    articulo: "Artículo 25",
    descripcion:
      "La devolución de documentos procede únicamente mediante solicitud escrita.",
  },
  {
    articulo: "Artículo 52",
    descripcion:
      "La inasistencia a clases no exime del pago oportuno de las colegiaturas.",
  },
  {
    articulo: "Artículo 61 inciso b)",
    descripcion:
      "El incumplimiento en el pago de colegiaturas constituye causa de baja.",
  },
  {
    articulo: "Artículo 63 inciso d)",
    descripcion:
      "Es obligación del alumno cumplir con el pago de colegiaturas y cuotas institucionales.",
  },
];

export const POLITICAS_CANCELACION: PoliticaItem[] = [
  {
    id: "cancelacion-inscripcion",
    numero: "01",
    titulo: "Cancelación de inscripción",
    notas: [
      "El alumno podrá solicitar la cancelación de su inscripción mediante escrito dirigido al Colegio San Andrés de Guanajuato.",
      "La cancelación únicamente surtirá efectos cuando exista resolución favorable por parte de la institución.",
      "La suspensión de asistencia a clases no constituye una cancelación automática.",
    ],
    fundamento: "Artículos 22, 23 y 24",
  },
  {
    id: "baja-voluntaria",
    numero: "02",
    titulo: "Baja voluntaria",
    introduccion: "Para tramitar una baja voluntaria el alumno deberá:",
    puntos: [
      "Presentar solicitud por escrito.",
      "Estar al corriente en sus pagos.",
      "No tener adeudos de biblioteca.",
      "No tener adeudos de laboratorios.",
      "No tener adeudos de equipo institucional.",
    ],
    fundamento: "Artículo 24",
  },
  {
    id: "baja-falta-pago",
    numero: "03",
    titulo: "Baja por falta de pago",
    introduccion:
      "La institución podrá realizar la baja administrativa cuando:",
    puntos: [
      "Existan hasta tres colegiaturas vencidas.",
      "El alumno incumpla con las fechas de pago.",
    ],
    fundamento: "Artículos 26 y 61",
  },
];

export const POLITICAS_REEMBOLSO: PoliticaItem[] = [
  {
    id: "cuotas-inscripcion",
    numero: "01",
    titulo: "Cuotas de inscripción",
    introduccion: "Las cuotas correspondientes a los siguientes conceptos:",
    puntos: [
      "Inscripción",
      "Reinscripción",
      "Ficha de admisión",
      "Seguro escolar",
      "Credencial",
      "Cursos propedéuticos",
    ],
    notas: [
      "No son reembolsables, ya que corresponden a derechos administrativos utilizados para reservar el lugar del estudiante y realizar los procesos de admisión e incorporación académica.",
    ],
    fundamento:
      "Se deriva del Artículo 12, el cual establece que el alumno debe cubrir los derechos correspondientes para formalizar su inscripción.",
  },
  {
    id: "colegiaturas",
    numero: "02",
    titulo: "Colegiaturas",
    introduccion: "Las colegiaturas pagadas no serán reembolsables cuando:",
    puntos: [
      "El alumno decida darse de baja.",
      "El alumno deje de asistir a clases.",
      "Exista baja administrativa.",
      "Exista baja académica.",
    ],
    notas: ["La ausencia del alumno no extingue la obligación de pago."],
    fundamento: "Artículo 52",
  },
  {
    id: "servicios-administrativos",
    numero: "03",
    titulo: "Servicios administrativos",
    introduccion: "Los pagos realizados por conceptos como:",
    puntos: [
      "Constancias",
      "Certificados",
      "Exámenes extraordinarios",
      "Titulación",
      "Reposición de credenciales",
      "Trámites administrativos",
    ],
    notas: [
      "No serán objeto de devolución una vez iniciado el trámite.",
      "Esto obedece a que dichos servicios generan costos administrativos inmediatos.",
    ],
  },
  {
    id: "seguro-escolar",
    numero: "04",
    titulo: "Seguro escolar",
    notas: [
      "Una vez emitida la póliza de seguro y registrada ante la aseguradora, no procederá devolución del importe pagado.",
    ],
  },
  {
    id: "casos-excepcionales",
    numero: "05",
    titulo: "Casos excepcionales",
    introduccion:
      "Únicamente podrán analizarse solicitudes de devolución cuando:",
    puntos: [
      "Exista un cobro duplicado.",
      "Se haya realizado un depósito por error comprobable.",
      "El Colegio cancele definitivamente un programa académico antes de iniciar actividades.",
    ],
    notas: ["La resolución corresponderá al Departamento Administrativo."],
    destacado: true,
  },
];
