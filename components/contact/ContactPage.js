"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const initialForm = {
  nombre: "",
  empresa: "",
  correo: "",
  telefono: "",
  servicio: "",
  mensaje: "",
  website: "",
};

export default function ContactPage() {
  const pageRef = useRef(null);
  const sendingRef = useRef(false);

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // Animaciones originales

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-hero-reveal",
        {
          y: 40,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".contact-panel-reveal",
        {
          y: 34,
          opacity: 0,
          scale: 0.985,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        }
      );
    }, page);

    return () => ctx.revert();
  }, []);

  // Actualizar formulario

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Enviar formulario mediante nuestra API

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sendingRef.current) return;

    if (
      !form.nombre.trim() ||
      !form.correo.trim() ||
      !form.servicio ||
      !form.mensaje.trim()
    ) {
      setStatus({
        type: "error",
        message: "Completa los campos obligatorios.",
      });

      return;
    }

    if (form.website) return;

    sendingRef.current = true;
    setLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(form),

        signal: AbortSignal.timeout(45000),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus({
          type: "error",
          message:
            data.message ||
            "No pudimos enviar tu solicitud.",
        });

        return;
      }

      setStatus({
        type: "success",
        message:
          "¡Gracias por contactarnos! Tu solicitud ha sido enviada correctamente. Nuestro equipo se pondrá en contacto contigo a la brevedad.",
      });

      setForm(initialForm);

    } catch (error) {
      console.log("Error de contacto:", error.name);

      setStatus({
        type: "error",
        message:
          error.name === "TimeoutError"
            ? "No pudimos confirmar el envío. Escríbenos a info@rtsec.com.pe."
            : "No pudimos conectar con el servicio de contacto. Inténtalo nuevamente.",
      });

    } finally {
      sendingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <main ref={pageRef} className="contact-page">

      {/* HERO */}

      <section className="contact-hero-section">
        <div className="container-main">
          <div className="contact-hero-shell">

            <p className="contact-kicker contact-hero-reveal">
              Contáctanos
            </p>

            <h1 className="contact-hero-title contact-hero-reveal">
              Conversemos sobre lo que tu operación
              <span>no puede dejar al azar.</span>
            </h1>

            <p className="contact-hero-text contact-hero-reveal">
              Arquitectura, ciberseguridad, conectividad e infraestructura
              diseñadas para organizaciones que necesitan control,
              continuidad y criterio técnico real.
            </p>

          </div>
        </div>
      </section>

      {/* SECCIÓN PRINCIPAL */}

      <section className="contact-main-section">
        <div className="container-main">
          <div className="contact-main-grid">

            {/* INFORMACIÓN CORPORATIVA */}

            <div className="contact-info-card contact-panel-reveal">

              <div className="contact-info-glow" />

              <p className="contact-kicker">
                RTSEC Perú
              </p>

              <h2 className="contact-info-title">
                Más que una cotización.
                <span>
                  Una conversación con dirección técnica.
                </span>
              </h2>

              <p className="contact-info-text">
                Cuéntanos qué reto estás enfrentando y te ayudamos
                a convertirlo en una ruta clara de arquitectura,
                protección y continuidad.
              </p>

              <div className="contact-info-points">

                <div className="contact-info-point">
                  <span>01</span>
                  <p>Arquitectura y consultoría técnica</p>
                </div>

                <div className="contact-info-point">
                  <span>02</span>
                  <p>Implementación, integración y operación</p>
                </div>

                <div className="contact-info-point">
                  <span>03</span>
                  <p>
                    Infraestructura, ciberseguridad y
                    conectividad empresarial
                  </p>
                </div>

              </div>

              <div className="contact-direct-block">

                <div>
                  <small>Correo</small>

                  <a href="mailto:info@rtsec.com.pe">
                    info@rtsec.com.pe
                  </a>
                </div>

                <div>
                  <small>Ubicación</small>
                  <p>Perú · Atención corporativa</p>
                </div>

              </div>

            </div>

            {/* FORMULARIO */}

            <div className="contact-form-card contact-panel-reveal">

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                aria-busy={loading}
              >

                {/* Honeypot */}

                <div hidden aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="contact-form-grid">

                  <div className="contact-field">

                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="name"
                      maxLength={120}
                      disabled={loading}
                      required
                    />

                    <label htmlFor="nombre">
                      Nombre completo
                    </label>

                  </div>

                  <div className="contact-field">

                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      value={form.empresa}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="organization"
                      maxLength={150}
                      disabled={loading}
                    />

                    <label htmlFor="empresa">
                      Empresa
                    </label>

                  </div>

                  <div className="contact-field">

                    <input
                      id="correo"
                      name="correo"
                      type="email"
                      value={form.correo}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="email"
                      maxLength={254}
                      disabled={loading}
                      required
                    />

                    <label htmlFor="correo">
                      Correo corporativo
                    </label>

                  </div>

                  <div className="contact-field">

                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="tel"
                      maxLength={40}
                      disabled={loading}
                    />

                    <label htmlFor="telefono">
                      Teléfono
                    </label>

                  </div>

                </div>

                {/* SERVICIO */}

                <div className="contact-field contact-field-full contact-select-field">

                  <select
                    id="servicio"
                    name="servicio"
                    value={form.servicio}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    aria-label="Servicio de interés"
                    className={form.servicio ? "has-value" : ""}
                  >

                    <option value="" disabled>
                      Selecciona un enfoque
                    </option>

                    <option value="Consultoría y arquitectura">
                      Consultoría y arquitectura
                    </option>

                    <option value="Implementación e integración">
                      Implementación e integración
                    </option>

                    <option value="Soporte y mantenimiento">
                      Soporte y mantenimiento
                    </option>

                    <option value="Servicios gestionados">
                      Servicios gestionados
                    </option>

                    <option value="Capacitación">
                      Capacitación
                    </option>

                    <option value="Otro">
                      Otro
                    </option>

                  </select>

                  <span
                    className="contact-select-arrow"
                    aria-hidden="true"
                  >
                    ▾
                  </span>

                </div>

                {/* MENSAJE */}

                <div className="contact-field contact-field-full contact-textarea">

                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder=" "
                    rows={6}
                    maxLength={3000}
                    disabled={loading}
                    required
                  />

                  <label htmlFor="mensaje">
                    Cuéntanos tu necesidad
                  </label>

                </div>

                {/* BOTÓN */}

                <div className="contact-form-footer">

                  <p>
                    Nuestro equipo se pondrá en contacto contigo
                    para atender tu requerimiento.
                  </p>

                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={loading}
                  >

                    {loading && (
                      <span
                        className="contact-spinner"
                        aria-hidden="true"
                      />
                    )}

                    {loading
                      ? "Enviando solicitud..."
                      : "Enviar solicitud"}

                  </button>

                </div>

                {/* ESTADO DEL ENVÍO */}

                {status.message && (

                  <div
                    className={`contact-form-status ${status.type}`}
                    role={
                      status.type === "error"
                        ? "alert"
                        : "status"
                    }
                  >

                    <span
                      className="contact-status-icon"
                      aria-hidden="true"
                    >
                      {status.type === "success" ? "✓" : "!"}
                    </span>

                    <span>{status.message}</span>

                  </div>

                )}

              </form>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}