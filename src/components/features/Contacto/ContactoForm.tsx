"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { contactoData } from "@/app/data/contacto";

const inputClass =
  "w-full rounded-xl border border-border bg-white py-3 pr-4 pl-10 text-sm text-brand placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F7F9FC] disabled:text-muted";

const iconClass =
  "pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted";

export function ContactoForm() {
  const [form, setForm] = useState({
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    correo: "",
    telefono: "",
    grado: "",
    programa: "",
    website: "",
  });
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  const programas = form.grado
    ? (contactoData.programasPorGrado[form.grado] ?? [])
    : [];

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "grado" ? { programa: "" } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviando(true);
    setError("");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre:
            `${form.nombre} ${form.apellidoPaterno} ${form.apellidoMaterno}`.trim(),
          correo: form.correo,
          telefono: form.telefono,
          grado: form.grado,
          programa: form.programa,
          website: form.website,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error || "No se pudo enviar tu solicitud. Intenta de nuevo.",
        );
        return;
      }

      setEnviado(true);
    } catch {
      setError("Error de conexión. Verifica tu internet e intenta nuevamente.");
    } finally {
      setEnviando(false);
    }
  };

  const whatsappMensaje = encodeURIComponent(
    `Hola, soy ${form.nombre} ${form.apellidoPaterno}. Me interesa recibir información sobre ${form.programa || form.grado || "la oferta educativa"} en USAG. Mi correo es ${form.correo} y mi teléfono ${form.telefono}.`,
  );

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-md shadow-brand/5 sm:p-8">
      {enviado ? (
        <div className="flex flex-col items-center py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/8 text-brand">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-brand">
            ¡Solicitud enviada, {form.nombre}!
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Recibimos tus datos en admisiones y nos pondremos en contacto
            contigo. Si prefieres atención inmediata, también puedes escribirnos
            por WhatsApp.
          </p>
          <a
            href={`https://wa.me/524778420513?text=${whatsappMensaje}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            <FaWhatsapp className="h-5 w-5" />
            Enviar también por WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setEnviado(false)}
            className="mt-4 text-xs font-medium text-muted underline-offset-4 hover:text-brand hover:underline"
          >
            Enviar otra solicitud
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="relative">
            <User className={iconClass} />
            <input
              type="text"
              required
              placeholder="Nombre*"
              value={form.nombre}
              onChange={(e) => update("nombre", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="relative">
              <User className={iconClass} />
              <input
                type="text"
                required
                placeholder="Apellido paterno*"
                value={form.apellidoPaterno}
                onChange={(e) => update("apellidoPaterno", e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="relative">
              <User className={iconClass} />
              <input
                type="text"
                required
                placeholder="Apellido materno*"
                value={form.apellidoMaterno}
                onChange={(e) => update("apellidoMaterno", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="relative">
              <Mail className={iconClass} />
              <input
                type="email"
                required
                placeholder="Correo electrónico*"
                value={form.correo}
                onChange={(e) => update("correo", e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="relative">
              <Phone className={iconClass} />
              <input
                type="tel"
                required
                placeholder="Teléfono*"
                value={form.telefono}
                onChange={(e) => update("telefono", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="relative">
            <GraduationCap className={iconClass} />
            <select
              required
              value={form.grado}
              onChange={(e) => update("grado", e.target.value)}
              className={`${inputClass} appearance-none pr-10`}
            >
              <option value="">Selecciona el grado de estudios*</option>
              {contactoData.grados.map((grado) => (
                <option key={grado} value={grado}>
                  {grado}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <FileText className={iconClass} />
            <select
              required
              disabled={!form.grado}
              value={form.programa}
              onChange={(e) => update("programa", e.target.value)}
              className={`${inputClass} appearance-none pr-10`}
            >
              <option value="">
                {form.grado
                  ? "Selecciona el programa de interés*"
                  : "Primero elige un grado de estudios"}
              </option>
              {programas.map((programa) => (
                <option key={programa} value={programa}>
                  {programa}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-center text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <p className="pt-1 text-center text-xs leading-relaxed text-muted">
            Al hacer clic en &ldquo;Solicitar información&rdquo;, reconoces
            haber leído nuestro{" "}
            <Link
              href="/aviso-de-privacidad"
              className="font-medium text-brand underline underline-offset-2 hover:text-brand/80"
            >
              Aviso de Privacidad
            </Link>
            .
          </p>

          <button
            type="submit"
            disabled={enviando}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {enviando ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Enviando solicitud...
              </>
            ) : (
              <>
                Solicitar información
                <ChevronRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
