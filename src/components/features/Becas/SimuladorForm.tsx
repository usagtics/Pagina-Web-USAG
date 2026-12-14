import { Calculator } from "lucide-react";
import {
  nivelesOferta,
  type NivelEducativo,
  type ProgramaEducativo,
} from "@/app/data/oferta";
import { becasConfig, type TipoBecaId } from "@/app/data/becas";

interface SimuladorFormProps {
  nivel: NivelEducativo;
  onNivelChange: (nivel: NivelEducativo) => void;
  programas: ProgramaEducativo[];
  slugSeleccionado: string;
  onProgramaChange: (slug: string) => void;
  tipoBeca: TipoBecaId;
  onTipoBecaChange: (tipo: TipoBecaId) => void;
  promedio: number;
  onPromedioChange: (promedio: number) => void;
}

export function SimuladorForm({
  nivel,
  onNivelChange,
  programas,
  slugSeleccionado,
  onProgramaChange,
  tipoBeca,
  onTipoBecaChange,
  promedio,
  onPromedioChange,
}: SimuladorFormProps) {
  const tipoActual = becasConfig.tiposBeca.find((t) => t.id === tipoBeca);

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
      <div className="flex items-center gap-2 text-brand">
        <Calculator className="h-5 w-5" />
        <h2 className="text-xl font-bold">Configura tu simulación</h2>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <label className="block text-xs font-semibold tracking-wider text-muted uppercase">
            1. Nivel educativo
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {nivelesOferta.map((n) => {
              const activo = n === nivel;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => onNivelChange(n)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    activo
                      ? "border-brand bg-brand text-white"
                      : "border-border bg-white text-muted hover:border-brand/40 hover:text-brand"
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="programa-select"
            className="block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            2. Programa académico
          </label>
          <select
            id="programa-select"
            value={slugSeleccionado}
            onChange={(e) => onProgramaChange(e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-border bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-brand focus:border-brand focus:outline-none"
          >
            {programas.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.nombre} ({p.campus})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="tipo-beca-select"
            className="block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            3. Tipo de beca
          </label>
          <select
            id="tipo-beca-select"
            value={tipoBeca}
            onChange={(e) => onTipoBecaChange(e.target.value as TipoBecaId)}
            className="mt-2.5 w-full rounded-xl border border-border bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-brand focus:border-brand focus:outline-none"
          >
            {becasConfig.tiposBeca.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
          {tipoActual && (
            <p className="mt-2 text-xs text-muted">{tipoActual.descripcion}</p>
          )}
        </div>

        {tipoActual?.requierePromedio && (
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="promedio-range"
                className="text-xs font-semibold tracking-wider text-muted uppercase"
              >
                4. Tu promedio general
              </label>
              <span className="rounded-lg bg-brand/10 px-3 py-1 text-base font-bold text-brand">
                {promedio.toFixed(1)}
              </span>
            </div>

            <input
              id="promedio-range"
              type="range"
              min={6.0}
              max={10.0}
              step={0.1}
              value={promedio}
              onChange={(e) => onPromedioChange(parseFloat(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer accent-brand"
            />

            <div className="mt-1.5 flex justify-between text-xs text-muted">
              <span>6.0</span>
              <span>7.0</span>
              <span>8.0</span>
              <span>9.0</span>
              <span>10.0</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
