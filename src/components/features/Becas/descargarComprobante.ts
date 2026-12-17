export interface DatosAspirante {
  nombre: string;
  correo: string;
  telefono: string;
}

const formatoMXN = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

export interface DatosComprobante {
  aspirante: DatosAspirante;
  nivel: string;
  programa: string;
  campus: string;
  tipoBeca: string;
  promedio?: number;
  porcentaje: number;
  mensualidadBase: number | null;
  ahorroMensual: number;
  mensualidadFinal: number | null;
  notaLegal: string;
}

function escaparHTML(valor: string | number) {
  return String(valor).replace(/[&<>"']/g, (caracter) => {
    const caracteres: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return caracteres[caracter];
  });
}

export function descargarComprobanteBeca(datos: DatosComprobante) {
  const fecha = new Intl.DateTimeFormat("es-MX", {
    dateStyle: "long",
  }).format(new Date());

  const ventana = window.open("", "_blank", "width=850,height=900");

  if (!ventana) {
    return;
  }

  const logo = `${window.location.origin}/logo-usag.jpeg`;

  const tieneCostos =
    datos.mensualidadBase !== null && datos.mensualidadFinal !== null;

  const filasCostos = tieneCostos
    ? `
      <tr>
        <td>Mensualidad regular</td>
        <td class="num">${formatoMXN.format(datos.mensualidadBase!)}</td>
      </tr>
      <tr>
        <td>Beca estimada (${escaparHTML(datos.porcentaje)}%)</td>
        <td class="num ahorro">-${formatoMXN.format(datos.ahorroMensual)}</td>
      </tr>
      <tr class="total">
        <td>Mensualidad estimada</td>
        <td class="num">${formatoMXN.format(datos.mensualidadFinal!)}</td>
      </tr>
    `
    : `
      <tr>
        <td colspan="2">
          Consulta los costos específicos directamente con Admisiones.
        </td>
      </tr>
    `;

  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Simulación de Beca - USAG</title>

      <style>
        * {
          box-sizing: border-box;
          font-family: system-ui, -apple-system, sans-serif;
        }

        body {
          margin: 0;
          padding: 40px;
          color: #1e293b;
          background: white;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding-bottom: 16px;
          margin-bottom: 24px;
          border-bottom: 3px solid #162252;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .logo {
          height: 56px;
          width: auto;
          object-fit: contain;
        }

        .brand {
          font-size: 16px;
          font-weight: 800;
          color: #162252;
        }

        .sub {
          margin-top: 2px;
          font-size: 12px;
          color: #64748b;
        }

        .badge {
          padding: 6px 14px;
          border-radius: 999px;
          background: #162252;
          color: white;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .section-title {
          margin: 0 0 8px 0;
          color: #162252;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          padding: 18px 20px;
          margin-bottom: 20px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
        }

        .grid-3 {
          grid-template-columns: 1.3fr 1.2fr 0.8fr;
        }

        .label {
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .value {
          margin-top: 4px;
          color: #0f172a;
          font-size: 14px;
          font-weight: 600;
          word-break: break-word;
        }

        table {
          width: 100%;
          margin-top: 8px;
          border-collapse: collapse;
        }

        td {
          padding: 12px 8px;
          border-bottom: 1px solid #e2e8f0;
          font-size: 14px;
        }

        .num {
          text-align: right;
          font-weight: 600;
        }

        .ahorro {
          color: #15803d;
        }

        .total td {
          padding-top: 16px;
          border-top: 2px solid #162252;
          border-bottom: none;
          color: #162252;
          font-size: 16px;
          font-weight: 800;
        }

        .nota {
          margin-top: 28px;
          padding: 14px;
          background: #f8fafc;
          border-left: 4px solid #162252;
          color: #475569;
          font-size: 11px;
          line-height: 1.5;
        }

        @media print {
          body {
            padding: 20px;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      </style>
    </head>

    <body>
      <div class="header">
        <div class="header-left">
          <img src="${logo}" alt="Logo USAG" class="logo">

          <div>
            <div class="brand">
              UNIVERSIDAD SAN ANDRÉS DE GUANAJUATO
            </div>
            <div class="sub">
              Resumen de Simulación de Beca · ${fecha}
            </div>
          </div>
        </div>

        <span class="badge">
          ${escaparHTML(datos.porcentaje)}% Beca Estimada
        </span>
      </div>

      <p class="section-title">Datos del Aspirante</p>
      <div class="grid grid-3">
        <div>
          <div class="label">Nombre</div>
          <div class="value">${escaparHTML(datos.aspirante.nombre)}</div>
        </div>

        <div>
          <div class="label">Correo Electrónico</div>
          <div class="value">${escaparHTML(datos.aspirante.correo)}</div>
        </div>

        <div>
          <div class="label">Teléfono</div>
          <div class="value">${escaparHTML(datos.aspirante.telefono)}</div>
        </div>
      </div>

      <p class="section-title">Detalles de la Simulación</p>
      <div class="grid">
        <div>
          <div class="label">Programa Académico</div>
          <div class="value">${escaparHTML(datos.programa)}</div>
        </div>

        <div>
          <div class="label">Nivel y Sede</div>
          <div class="value">
            ${escaparHTML(datos.nivel)} · ${escaparHTML(datos.campus)}
          </div>
        </div>

        <div>
          <div class="label">Tipo de Beca</div>
          <div class="value">${escaparHTML(datos.tipoBeca)}</div>
        </div>

        ${
          datos.promedio !== undefined
            ? `
              <div>
                <div class="label">Promedio Simulado</div>
                <div class="value">${escaparHTML(datos.promedio.toFixed(1))}</div>
              </div>
            `
            : ""
        }
      </div>

      <table>
        <tbody>
          ${filasCostos}
        </tbody>
      </table>

      <div class="nota">
        ${escaparHTML(datos.notaLegal)}
      </div>

      <script>
        window.onload = function () {
          window.print();
        };
      </script>
    </body>
    </html>
  `);

  ventana.document.close();
}
