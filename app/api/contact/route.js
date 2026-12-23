import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const serviciosPermitidos = [
  "Consultoría y arquitectura",
  "Implementación e integración",
  "Soporte y mantenimiento",
  "Servicios gestionados",
  "Capacitación",
  "Otro",
];

export async function POST(request) {
  let transporter;

  try {
    const data = await request.json();

    const limpiar = (value) =>
      typeof value === "string" ? value.trim() : "";

    const nombre = limpiar(data.nombre);
    const empresa = limpiar(data.empresa);
    const correo = limpiar(data.correo);
    const telefono = limpiar(data.telefono);
    const servicio = limpiar(data.servicio);
    const mensaje = limpiar(data.mensaje);
    const website = limpiar(data.website);

    // Protección básica contra bots

    if (website) {
      return NextResponse.json(
        {
          success: false,
          message: "Solicitud inválida.",
        },
        { status: 400 }
      );
    }

    // Validación de campos obligatorios

    if (!nombre || !correo || !servicio || !mensaje) {
      return NextResponse.json(
        {
          success: false,
          message: "Completa los campos obligatorios.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

    if (!emailRegex.test(correo)) {
      return NextResponse.json(
        {
          success: false,
          message: "Ingresa un correo electrónico válido.",
        },
        { status: 400 }
      );
    }

    if (
      nombre.length > 120 ||
      empresa.length > 150 ||
      correo.length > 254 ||
      telefono.length > 40 ||
      mensaje.length > 3000 ||
      !serviciosPermitidos.includes(servicio)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Los datos ingresados no son válidos.",
        },
        { status: 400 }
      );
    }

    // Configuración SMTP

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS;
    const smtpTo = process.env.SMTP_TO?.trim();

    if (!smtpHost || !smtpUser || !smtpPass || !smtpTo) {
      console.error("Configuración SMTP incompleta.");

      return NextResponse.json(
        {
          success: false,
          message: "El servicio de correo no está disponible.",
        },
        { status: 500 }
      );
    }

    // Conexión SMTP autenticada con HostingLabs

    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: 465,
      secure: true,

      auth: {
        user: smtpUser,
        pass: smtpPass,
      },

      authMethod: "LOGIN",
      forceAuth: true,

      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,

      tls: {
        rejectUnauthorized: true,
        minVersion: "TLSv1.2",
      },
    });

    // Verificar conexión y autenticación SMTP

    await transporter.verify();

    console.log("Verificación SMTP completada.");

    // Protección contra inyección HTML

    const escapeHtml = (value) =>
      String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const fecha = new Intl.DateTimeFormat("es-PE", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "America/Lima",
    }).format(new Date());

    // Diseño del correo corporativo

    const html = `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 650px;
        margin: auto;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        overflow: hidden;
      ">

        <div style="
          background: #08101f;
          padding: 28px;
          color: #ffffff;
        ">
          <h1 style="margin: 0; font-size: 24px;">
            RTSEC PERÚ
          </h1>

          <p style="margin: 8px 0 0; color: #94a3b8;">
            Nueva oportunidad de contacto
          </p>
        </div>

        <div style="padding: 28px; background: #ffffff;">

          <h2 style="color: #0f172a;">
            Nueva solicitud comercial
          </h2>

          <p style="color: #475569;">
            Un visitante del sitio web desea ponerse
            en contacto con RTSEC.
          </p>

          <table style="
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          ">

            <tr>
              <td style="padding: 12px; background: #f1f5f9;">
                Nombre
              </td>
              <td style="padding: 12px;">
                ${escapeHtml(nombre)}
              </td>
            </tr>

            <tr>
              <td style="padding: 12px; background: #f1f5f9;">
                Empresa
              </td>
              <td style="padding: 12px;">
                ${escapeHtml(empresa || "No especificada")}
              </td>
            </tr>

            <tr>
              <td style="padding: 12px; background: #f1f5f9;">
                Correo
              </td>
              <td style="padding: 12px;">
                ${escapeHtml(correo)}
              </td>
            </tr>

            <tr>
              <td style="padding: 12px; background: #f1f5f9;">
                Teléfono
              </td>
              <td style="padding: 12px;">
                ${escapeHtml(telefono || "No especificado")}
              </td>
            </tr>

            <tr>
              <td style="padding: 12px; background: #f1f5f9;">
                Servicio
              </td>
              <td style="padding: 12px;">
                ${escapeHtml(servicio)}
              </td>
            </tr>

          </table>

          <h3 style="margin-top: 28px; color: #0f172a;">
            Requerimiento del cliente
          </h3>

          <div style="
            padding: 18px;
            background: #f8fafc;
            border-left: 4px solid #2563eb;
            color: #334155;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
          ">${escapeHtml(mensaje)}</div>

          <p style="margin-top: 24px; color: #64748b;">
            Fecha: ${escapeHtml(fecha)}
          </p>

        </div>

        <div style="
          background: #f1f5f9;
          padding: 18px;
          text-align: center;
          font-size: 12px;
          color: #64748b;
        ">
          Mensaje generado automáticamente desde
          el sitio web corporativo de RTSEC Perú.
        </div>

      </div>
    `;

    // Envío del correo

    const info = await transporter.sendMail({
      from: {
        name: "RTSEC | Sitio Web",
        address: smtpUser,
      },

      to: smtpTo,

      envelope: {
        from: smtpUser,
        to: [smtpTo],
      },

      replyTo: {
        address: correo,
      },

      subject: "Nueva solicitud de contacto | RTSEC Perú",

      text: `
Nueva solicitud de contacto

Nombre: ${nombre}
Empresa: ${empresa || "No especificada"}
Correo: ${correo}
Teléfono: ${telefono || "No especificado"}
Servicio: ${servicio}

Mensaje:
${mensaje}

Fecha: ${fecha}
      `,

      html,
    });

    if (!info.accepted || info.accepted.length === 0) {
      throw new Error(
        "El servidor SMTP no aceptó el mensaje."
      );
    }

    console.log("Correo aceptado por SMTP:", {
      messageId: info.messageId,
      response: info.response,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Solicitud enviada correctamente.",
      },
      { status: 200 }
    );

  } catch (error) {

    console.error("Error SMTP:", {
      code: error.code,
      message: error.message,
      command: error.command,
      responseCode: error.responseCode,
      response: error.response,
    });

    return NextResponse.json(
      {
        success: false,
        message:
          "No pudimos enviar tu solicitud. Inténtalo nuevamente.",
      },
      { status: 500 }
    );

  } finally {
    if (transporter) {
      transporter.close();
    }
  }
}