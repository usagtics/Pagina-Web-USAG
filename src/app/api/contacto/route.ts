import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      nombre = "",
      correo = "",
      telefono = "",
      grado = "",
      programa = "",
      campus = "",
      mensaje = "",
      website = "",
    } = body;

    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!nombre.trim() || !correo.trim()) {
      return NextResponse.json(
        { error: "El nombre y el correo electrónico son obligatorios." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      return NextResponse.json(
        { error: "El formato del correo electrónico no es válido." },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        ciphers: "SSLv3",
      },
    });

    const asuntoPrograma =
      programa.trim() || grado.trim() || "Información general";

    await transporter.sendMail({
      from: `"Sitio Web USAG" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: correo.trim(),
      subject: `[Admisiones Web] ${asuntoPrograma} — ${nombre.trim()}`,
      text: [
        `Nombre: ${nombre}`,
        `Correo: ${correo}`,
        `Teléfono: ${telefono || "No proporcionado"}`,
        `Grado: ${grado || "No especificado"}`,
        `Programa: ${programa || "No especificado"}`,
        `Campus: ${campus || "No especificado"}`,
        "",
        "Mensaje:",
        mensaje || "Sin comentarios adicionales.",
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #162252; max-width: 600px; line-height: 1.6;">
          <h2 style="margin: 0 0 16px; border-bottom: 2px solid #162252; padding-bottom: 8px;">
            Nueva solicitud de información — USAG
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 140px;">Nombre:</td>
              <td style="padding: 6px 0;">${escapeHtml(nombre.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Correo:</td>
              <td style="padding: 6px 0;">${escapeHtml(correo.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Teléfono:</td>
              <td style="padding: 6px 0;">${escapeHtml(telefono.trim() || "No proporcionado")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Grado:</td>
              <td style="padding: 6px 0;">${escapeHtml(grado.trim() || "No especificado")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Programa:</td>
              <td style="padding: 6px 0;">${escapeHtml(programa.trim() || "No especificado")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Campus:</td>
              <td style="padding: 6px 0;">${escapeHtml(campus.trim() || "No especificado")}</td>
            </tr>
          </table>

          <div style="margin-top: 16px; padding: 12px 16px; background: #f7f9fc; border-left: 3px solid #162252;">
            <p style="margin: 0 0 4px; font-weight: bold; font-size: 13px;">Mensaje:</p>
            <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">
              ${escapeHtml(mensaje.trim() || "Sin comentarios adicionales.")}
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error enviando correo:", error);
    return NextResponse.json(
      { error: "No se pudo enviar tu solicitud. Intenta nuevamente." },
      { status: 500 },
    );
  }
}
