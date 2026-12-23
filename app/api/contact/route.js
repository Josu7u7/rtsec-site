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
  try {
    const body = await request.json();

    const limpiar = (value) =>
      typeof value === "string" ? value.trim() : "";

    const nombre = limpiar(body.nombre);
    const empresa = limpiar(body.empresa);
    const correo = limpiar(body.correo);
    const telefono = limpiar(body.telefono);
    const servicio = limpiar(body.servicio);
    const mensaje = limpiar(body.mensaje);
    const website = limpiar(body.website);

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

    // Validar campos obligatorios

    if (!nombre || !correo || !servicio || !mensaje) {
      return NextResponse.json(
        {
          success: false,
          message: "Completa los campos obligatorios.",
        },
        { status: 400 }
      );
    }

    // Validar correo electrónico

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(correo)) {
      return NextResponse.json(
        {
          success: false,
          message: "Ingresa un correo electrónico válido.",
        },
        { status: 400 }
      );
    }

    // Validar servicio

    if (!serviciosPermitidos.includes(servicio)) {
      return NextResponse.json(
        {
          success: false,
          message: "Selecciona un servicio válido.",
        },
        { status: 400 }
      );
    }

    // Validar longitud de campos

    if (
      nombre.length > 120 ||
      empresa.length > 150 ||
      correo.length > 254 ||
      telefono.length > 40 ||
      mensaje.length > 3000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Los datos exceden el límite permitido.",
        },
        { status: 400 }
      );
    }

    // Variables privadas

    const apiUrl = process.env.RTSEC_API_URL;
    const apiToken = process.env.RTSEC_API_TOKEN;

    if (!apiUrl || !apiToken) {
      console.error("RTSEC: Variables de API no configuradas.");

      return NextResponse.json(
        {
          success: false,
          message: "El servicio de correo no está disponible.",
        },
        { status: 500 }
      );
    }

    // Enviar solicitud a HostingLabs

    const response = await fetch(apiUrl, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiToken,
      },

      body: JSON.stringify({
        nombre,
        empresa,
        correo,
        telefono,
        servicio,
        mensaje,
        website,
      }),

      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      console.error(
        "RTSEC: Error de API.",
        response.status
      );

      return NextResponse.json(
        {
          success: false,
          message: "No pudimos enviar tu solicitud. Inténtalo nuevamente.",
        },
        { status: 502 }
      );
    }

    // Respuesta exitosa

    return NextResponse.json(
      {
        success: true,
        message: "Solicitud enviada correctamente.",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("RTSEC: Error de contacto.", error.name);

    return NextResponse.json(
      {
        success: false,
        message: "No pudimos enviar tu solicitud. Inténtalo nuevamente.",
      },
      { status: 500 }
    );
  }
}