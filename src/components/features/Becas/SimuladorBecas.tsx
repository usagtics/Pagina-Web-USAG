"use client";

import { useMemo, useState } from "react";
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
import { ModalComprobante, type DatosAspirante } from "./ModalComprobante";
import { descargarComprobanteBeca } from "./descargarComprobante";

export function SimuladorBecas() {
  const programasDisponibles = useMemo(
    () =>
      ofertaData.programas.filter(
        (p) => !becasConfig.programasExcluidos.includes(p.slug),
      ),
    [],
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
  const [modoModal, setModoModal] = useState<"pdf" | "whatsapp" | null>(null);
  const [datosAspirante, setDatosAspirante] = useState<DatosAspirante | null>(
    null,
  );

  const programaActual = useMemo(
    () =>
      programasDelNivel.find((p) => p.slug === slugPrograma) ??
      programasDelNivel[0],
    [programasDelNivel, slugPrograma],
  );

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

  const abrirWhatsApp = (aspirante: DatosAspirante) => {
    if (!programaActual) return;
    const tipoActual = becasConfig.tiposBeca.find((t) => t.id === tipoBeca);

    const mensaje = construirMensajeWhatsApp({
      nombre: aspirante.nombre,
      correo: aspirante.correo,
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

  const generarPDF = (aspirante: DatosAspirante) => {
    if (!programaActual) return;
    const tipoActual = becasConfig.tiposBeca.find((t) => t.id === tipoBeca);

    descargarComprobanteBeca({
      aspirante,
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

  const handleAccion = (accion: "pdf" | "whatsapp") => {
    if (datosAspirante) {
      if (accion === "whatsapp") abrirWhatsApp(datosAspirante);
      else generarPDF(datosAspirante);
      return;
    }
    setModoModal(accion);
  };

  const handleConfirmarModal = (aspirante: DatosAspirante) => {
    setDatosAspirante(aspirante);
    if (modoModal === "whatsapp") abrirWhatsApp(aspirante);
    else if (modoModal === "pdf") generarPDF(aspirante);
  };

  return (
    <section className="bg-[#F7F9FC] py-12 lg:py-16">
      <Container className="max-w-7xl">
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
            onIniciarAdmision={() => handleAccion("whatsapp")}
            onDescargar={() => handleAccion("pdf")}
          />
        </div>
      </Container>

      <ModalComprobante
        modo={modoModal}
        onCerrar={() => setModoModal(null)}
        onConfirmar={handleConfirmarModal}
      />
    </section>
  );
}
