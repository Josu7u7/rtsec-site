"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    ctxRef.current = gsap.context(() => {
      const media = hero.querySelector(".hero-stage-media");
      const glow = hero.querySelector(".hero-grid-glow");
      const kicker = hero.querySelector(".hero-kicker");
      const lines = hero.querySelectorAll(".hero-line");
      const subtitle = hero.querySelector(".hero-subtitle");

      /* =====================================================
         INITIAL STATE
         Sin filtros. Sin blur.
      ===================================================== */

      gsap.set(media, {
        scale: 1.02,
        opacity: 1,
      });

      gsap.set(glow, {
        opacity: 0,
      });

      gsap.set(kicker, {
        y: 12,
        opacity: 0,
      });

      gsap.set(lines, {
        yPercent: 108,
        opacity: 0,
      });

      gsap.set(subtitle, {
        y: 12,
        opacity: 0,
      });

      /* =====================================================
         ENTRANCE
      ===================================================== */

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.to(
        media,
        {
          scale: 1,
          duration: 1.15,
          ease: "power2.out",

          onComplete: () => {
            gsap.set(media, {
              clearProps: "transform",
            });
          },
        },
        0
      );

      tl.to(
        glow,
        {
          opacity: 1,
          duration: 1.05,
          ease: "power2.out",
        },
        0.05
      );

      tl.to(
        kicker,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,

          onComplete: () => {
            gsap.set(kicker, {
              clearProps: "transform",
            });
          },
        },
        0.18
      );

      tl.to(
        lines,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.82,
          stagger: 0.085,

          onComplete: () => {
            gsap.set(lines, {
              clearProps: "transform",
            });
          },
        },
        0.26
      );

      tl.to(
        subtitle,
        {
          y: 0,
          opacity: 1,
          duration: 0.58,

          onComplete: () => {
            gsap.set(subtitle, {
              clearProps: "transform",
            });
          },
        },
        0.76
      );
    }, hero);

    return () => {
      try {
        ctxRef.current?.revert();
      } catch {}

      ctxRef.current = null;
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="hero-section"
    >
      <div className="hero-stage-media">
        <img
          src="/images/hero-rtsec.jpg"
          alt="Infraestructura tecnológica y ciberseguridad RTSEC"
          className="hero-bg-image"
        />

        <div className="hero-vignette" />
        <div className="hero-grid-glow" />
      </div>

      <div className="container-main hero-content-wrap">
        <div className="hero-heading-group">
          <p className="hero-kicker">
            Arquitectura crítica · Ciberseguridad · Continuidad operativa
          </p>

          <h1 className="hero-title">
            <span className="hero-line-wrap">
              <span className="hero-line">
                Lo importante no es
              </span>
            </span>

            <span className="hero-line-wrap">
              <span className="hero-line">
                si pasará algo.
              </span>
            </span>

            <span className="hero-line-wrap">
              <span className="hero-line">
                Es qué tan preparado estás
              </span>
            </span>

            <span className="hero-line-wrap">
              <span className="hero-line hero-line-accent">
                cuando pase.
              </span>
            </span>
          </h1>

          <p className="hero-subtitle">
            Redes que fluyen. Seguridad que resiste.
          </p>
        </div>
      </div>
    </section>
  );
}