import {
  ArrowRight,
  Download,
  GraduationCap,
  Info,
  Sparkles,
} from "lucide-react";

const formatoMXN = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

interface SimuladorResultadoProps {
  etiqueta: string;
  porcentaje: number;
  nombrePrograma?: string;
  mensualidadBase: number | null;
  ahorroMensual: number;
  mensualidadFinal: number | null;
  notaLegal: string;
  onIniciarAdmision: () => void;
  onDescargar: () => void;
}

export function SimuladorResultado({
  etiqueta,
  porcentaje,
  nombrePrograma,
  mensualidadBase,
  ahorroMensual,
  mensualidadFinal,
  notaLegal,
  onIniciarAdmision,
  onDescargar,
}: SimuladorResultadoProps) {
  return (
    <div className="rounded-3xl border border-border bg-brand p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" />
          {etiqueta}
        </span>
        <GraduationCap className="h-6 w-6 text-white/70" />
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">
          Beca estimada
        </p>
        <p className="mt-1 text-5xl font-bold tracking-tight">{porcentaje}%</p>
      </div>

      {nombrePrograma && (
        <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
          <p className="font-semibold text-white">{nombrePrograma}</p>

          {mensualidadBase !== null && mensualidadFinal !== null ? (
            <>
              <div className="flex justify-between text-white/75">
                <span>Mensualidad regular</span>
                <span className={porcentaje > 0 ? "line-through" : ""}>
                  {formatoMXN.format(mensualidadBase)}
                </span>
              </div>

              <div className="flex justify-between text-white/75">
                <span>Ahorro mensual</span>
                <span>-{formatoMXN.format(ahorroMensual)}</span>
              </div>

              <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
                <span className="font-semibold">Mensualidad estimada</span>
                <span className="text-2xl font-bold">
                  {formatoMXN.format(mensualidadFinal)}
                </span>
              </div>
            </>
          ) : (
            <p className="text-xs text-white/80">
              Consulta los costos específicos de este programa directamente con
              admisiones.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onIniciarAdmision}
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-opacity hover:opacity-90"
        >
          Iniciar proceso de admisión
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onDescargar}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
        >
          <Download className="h-4 w-4" />
          Descargar resumen (PDF)
        </button>
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/70">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{notaLegal}</span>
      </p>
    </div>
  );
}
