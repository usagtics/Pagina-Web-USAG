"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Mail, Pencil, Phone, User } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  nivelesOferta,
  ofertaData,
  type NivelEducativo,
} from "@/app/data/oferta";
import {
  becasConfig,
  calcularBeca,
  construirMensajeWhatsApp,
  extraerMensualidad,
  type TipoBecaId,
} from "@/app/data/becas";
import { whatsappConfig } from "@/app/data/navigation";
import { SimuladorForm } from "./SimuladorForm";
import { SimuladorResultado } from "./SimuladorResultado";
import {
  descargarComprobanteBeca,
  type DatosAspirante,
} from "./descargarComprobante";

export function SimuladorBecas() {
  const programasDisponibles = useMemo(
    () =>
      ofertaData.programas.filter(
        (p) => !becasConfig.programasExcluidos.includes(p.slug),
      ),
    [],
  );

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [datosAspirante, setDatosAspirante] = useState<DatosAspirante | null>(
    null,
  );

  const [nivel, setNivel] = useState<NivelEducativo>(nivelesOferta[2]);

  const programasDelNivel = useMemo(
    () => programasDisponibles.filter((p) => p.nivel === nivel),
    [nivel, programasDisponibles],
  );

  const [slugPrograma, setSlugPrograma] = useState<string>(
    programasDelNivel[0]?.slug ?? "",
  );
  const [tipoBeca, setTipoBeca] = useState<TipoBecaId>("academica");
  const [promedio, setPromedio] = useState<number>(8.8);

  const programaActual = useMemo(
    () =>
      programasDelNivel.find((p) => p.slug === slugPrograma) ??
      programasDelNivel[0],
    [programasDelNivel, slugPrograma],
  );

  const handleGuardarDatos = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !telefono.trim()) return;

    setDatosAspirante({
      nombre: nombre.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
    });
  };

  const handleCambioNivel = (nuevoNivel: NivelEducativo) => {
    setNivel(nuevoNivel);
    const primero = programasDisponibles.find((p) => p.nivel === nuevoNivel);
    setSlugPrograma(primero?.slug ?? "");
  };

  const mensualidadBase = programaActual
    ? extraerMensualidad(programaActual.costos)
    : null;

  const { porcentaje, etiqueta } = calcularBeca(tipoBeca, promedio, nivel);
  const ahorroMensual = mensualidadBase
    ? (mensualidadBase * porcentaje) / 100
    : 0;
  const mensualidadFinal = mensualidadBase
    ? mensualidadBase - ahorroMensual
    : null;

  const abrirWhatsApp = () => {
    if (!programaActual || !datosAspirante) return;
    const tipoActual = becasConfig.tiposBeca.find((t) => t.id === tipoBeca);

    const mensaje = construirMensajeWhatsApp({
      nombre: datosAspirante.nombre,
      correo: datosAspirante.correo,
      programa: programaActual.nombre,
      nivel,
      campus: programaActual.campus,
      tipoBeca: etiqueta,
      porcentaje,
      promedio: tipoActual?.requierePromedio ? promedio : undefined,
      mensualidadFinal,
    });

    const baseUrl = whatsappConfig.url.split("?")[0];
    const url = `${baseUrl}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const generarPDF = () => {
    if (!programaActual || !datosAspirante) return;
    const tipoActual = becasConfig.tiposBeca.find((t) => t.id === tipoBeca);

    descargarComprobanteBeca({
      aspirante: datosAspirante,
      nivel,
      programa: programaActual.nombre,
      campus: programaActual.campus,
      tipoBeca: etiqueta,
      promedio: tipoActual?.requierePromedio ? promedio : undefined,
      porcentaje,
      mensualidadBase,
      ahorroMensual,
      mensualidadFinal,
      notaLegal: becasConfig.notaLegal,
    });
  };

  return (
    <section className="bg-[#F7F9FC] py-12 lg:py-16">
      <Container className="max-w-7xl">
        {!datosAspirante ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8">
            <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              Paso 1 de 2
            </span>
            <h2 className="mt-3 text-2xl font-bold text-brand">
              Ingresa tus datos para comenzar
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Usaremos esta información para personalizar tu cálculo y generar
              tu comprobante informativo de beca.
            </p>

            <form onSubmit={handleGuardarDatos} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="aspirante-nombre"
                  className="block text-xs font-semibold tracking-wider text-muted uppercase"
                >
                  Nombre completo*
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="aspirante-nombre"
                    type="text"
                    required
                    placeholder="Ej. María Fernanda López"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full rounded-xl border border-border bg-[#F7F9FC] py-3 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="aspirante-correo"
                    className="block text-xs font-semibold tracking-wider text-muted uppercase"
                  >
                    Correo electrónico*
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      id="aspirante-correo"
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      className="w-full rounded-xl border border-border bg-[#F7F9FC] py-3 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="aspirante-telefono"
                    className="block text-xs font-semibold tracking-wider text-muted uppercase"
                  >
                    Teléfono / WhatsApp*
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      id="aspirante-telefono"
                      type="tel"
                      required
                      placeholder="477 123 4567"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full rounded-xl border border-border bg-[#F7F9FC] py-3 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Continuar al simulador
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-3.5 text-sm shadow-xs">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
                <span className="font-semibold text-brand">
                  {datosAspirante.nombre}
                </span>
                <span>{datosAspirante.correo}</span>
                <span>{datosAspirante.telefono}</span>
              </div>
              <button
                type="button"
                onClick={() => setDatosAspirante(null)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <Pencil className="h-3.5 w-3.5" />
                Editar datos
              </button>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <SimuladorForm
                nivel={nivel}
                onNivelChange={handleCambioNivel}
                programas={programasDelNivel}
                slugSeleccionado={programaActual?.slug ?? ""}
                onProgramaChange={setSlugPrograma}
                tipoBeca={tipoBeca}
                onTipoBecaChange={setTipoBeca}
                promedio={promedio}
                onPromedioChange={setPromedio}
              />

              <SimuladorResultado
                etiqueta={etiqueta}
                porcentaje={porcentaje}
                nombrePrograma={programaActual?.nombre}
                mensualidadBase={mensualidadBase}
                ahorroMensual={ahorroMensual}
                mensualidadFinal={mensualidadFinal}
                notaLegal={becasConfig.notaLegal}
                onIniciarAdmision={abrirWhatsApp}
                onDescargar={generarPDF}
              />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
