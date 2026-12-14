"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Download, Mail, Phone, User, X } from "lucide-react";

export interface DatosAspirante {
  nombre: string;
  correo: string;
  telefono: string;
}

interface ModalComprobanteProps {
  modo: "pdf" | "whatsapp" | null;
  onCerrar: () => void;
  onConfirmar: (datos: DatosAspirante) => void;
}

export function ModalComprobante({
  modo,
  onCerrar,
  onConfirmar,
}: ModalComprobanteProps) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  if (!modo) return null;

  const esWhatsApp = modo === "whatsapp";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !telefono.trim()) return;

    onConfirmar({
      nombre: nombre.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
    });
    onCerrar();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-comprobante-titulo"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-border bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar"
          className="absolute top-5 right-5 cursor-pointer rounded-full p-1.5 text-muted transition-colors hover:bg-[#F7F9FC] hover:text-brand"
        >
          <X className="h-5 w-5" />
        </button>

        <h3
          id="modal-comprobante-titulo"
          className="text-xl font-bold text-brand"
        >
          {esWhatsApp
            ? "Inicia tu proceso de admisión"
            : "Personaliza tu comprobante"}
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          {esWhatsApp
            ? "Ingresa tus datos para enviarlos junto con tu simulación a un asesor por WhatsApp."
            : "Ingresa tus datos para incluirlos en tu resumen de beca descargable."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="aspirante-nombre"
              className="block text-xs font-semibold tracking-wider text-muted uppercase"
            >
              Nombre completo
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
                className="w-full rounded-xl border border-border bg-[#F7F9FC] py-2.5 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="aspirante-correo"
              className="block text-xs font-semibold tracking-wider text-muted uppercase"
            >
              Correo electrónico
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
                className="w-full rounded-xl border border-border bg-[#F7F9FC] py-2.5 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="aspirante-telefono"
              className="block text-xs font-semibold tracking-wider text-muted uppercase"
            >
              Teléfono / WhatsApp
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
                className="w-full rounded-xl border border-border bg-[#F7F9FC] py-2.5 pr-4 pl-10 text-sm text-brand focus:border-brand focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCerrar}
              className="w-1/3 cursor-pointer rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-[#F7F9FC] hover:text-brand"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex w-2/3 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {esWhatsApp ? (
                <>
                  Continuar a WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Generar PDF
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
